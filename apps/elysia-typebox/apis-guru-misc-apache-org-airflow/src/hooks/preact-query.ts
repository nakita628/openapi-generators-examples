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

export function getConfigKey() {
  return ['config'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getDagSourcesKey() {
  return ['dagSources'] as const
}

export function getDagWarningsKey() {
  return ['dagWarnings'] as const
}

export function getDagsKey() {
  return ['dags'] as const
}

export function getDatasetsKey() {
  return ['datasets'] as const
}

export function getEventLogsKey() {
  return ['eventLogs'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getImportErrorsKey() {
  return ['importErrors'] as const
}

export function getPermissionsKey() {
  return ['permissions'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getPoolsKey() {
  return ['pools'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVariablesKey() {
  return ['variables'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConnectionsMutationKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function getPostConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.post>[0]
          options?: Parameters<typeof client.connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectionsTestMutationKey() {
  return ['connections', '/connections/test', 'POST'] as const
}

export function getPostConnectionsTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.test.post>[0]
      options?: Parameters<typeof client.connections.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectionsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.test.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.test.post>[0]
          options?: Parameters<typeof client.connections.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionsTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdQueryKey(
  params: Parameters<typeof client.connections>[0],
) {
  return ['connections', '/connections/{connection_id}', params] as const
}

export function getConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connection_id}', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connection_id}', 'PATCH'] as const
}

export function getPatchConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDagSourcesFileTokenQueryKey(params: Parameters<typeof client.dagSources>[0]) {
  return ['dagSources', '/dagSources/{file_token}', params] as const
}

export function getDagSourcesFileTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dagSources>[0],
  options?: Parameters<ReturnType<typeof client.dagSources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagSourcesFileTokenQueryKey>
  >({
    queryKey: getDagSourcesFileTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dagSources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagSourcesFileToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dagSources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagSourcesFileTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dagSources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagSourcesFileTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagSourcesFileToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dagSources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagSourcesFileTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dagSources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagSourcesFileTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDagWarningsQueryKey(options?: Parameters<typeof client.dagWarnings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dagWarnings', '/dagWarnings', keyArgs] as const
}

export function getDagWarningsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dagWarnings.get>>['error'], null>,
>(options?: Parameters<typeof client.dagWarnings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDagWarningsQueryKey>
  >({
    queryKey: getDagWarningsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dagWarnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDagWarnings<
  TData = Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dagWarnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDagWarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dagWarnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDagWarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDagWarnings<
  TData = Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dagWarnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDagWarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dagWarnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDagWarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDagsQueryKey(options?: Parameters<typeof client.dags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dags', '/dags', keyArgs] as const
}

export function getDagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dags.get>>['error'], null>,
>(options?: Parameters<typeof client.dags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDagsQueryKey>
  >({
    queryKey: getDagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDags<
  TData = Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDags<
  TData = Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchDagsMutationKey() {
  return ['dags', '/dags', 'PATCH'] as const
}

export function getPatchDagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dags.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dags.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dags.patch>[0]
      options: Parameters<typeof client.dags.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDags<
  TError = Exclude<Awaited<ReturnType<typeof client.dags.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dags.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dags.patch>[0]
          options: Parameters<typeof client.dags.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDagsDagIdQueryKey(params: Parameters<typeof client.dags>[0]) {
  return ['dags', '/dags/{dag_id}', params] as const
}

export function getDagsDagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dags>[0],
  options?: Parameters<ReturnType<typeof client.dags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdQueryKey>
  >({
    queryKey: getDagsDagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDagsDagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDagsDagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDagsDagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDagsDagIdMutationKey() {
  return ['dags', '/dags/{dag_id}', 'DELETE'] as const
}

export function getDeleteDagsDagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDagsDagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDagsDagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDagsDagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDagsDagIdMutationKey() {
  return ['dags', '/dags/{dag_id}', 'PATCH'] as const
}

export function getPatchDagsDagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dags>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dags>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dags>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsDagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dags>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dags>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDagsDagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDagsDagIdClearTaskInstancesMutationKey() {
  return ['dags', '/dags/{dag_id}/clearTaskInstances', 'POST'] as const
}

export function getPostDagsDagIdClearTaskInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['clearTaskInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dags>['clearTaskInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dags>['clearTaskInstances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dags>['clearTaskInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDagsDagIdClearTaskInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).clearTaskInstances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDagsDagIdClearTaskInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['clearTaskInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['clearTaskInstances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dags>['clearTaskInstances']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dags>['clearTaskInstances']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDagsDagIdClearTaskInstancesMutationOptions<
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

export function getDagsDagIdDagRunsQueryKey(
  params: Parameters<typeof client.dags>[0],
  options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dags', '/dags/{dag_id}/dagRuns', params, keyArgs] as const
}

export function getDagsDagIdDagRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDagsDagIdDagRunsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDagsDagIdDagRunsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDagsDagIdDagRunsMutationKey() {
  return ['dags', '/dags/{dag_id}/dagRuns', 'POST'] as const
}

export function getPostDagsDagIdDagRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dags>['dagRuns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDagsDagIdDagRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).dagRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDagsDagIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dags>['dagRuns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDagsDagIdDagRunsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
) {
  return ['dags', '/dags/{dag_id}/dagRuns/{dag_run_id}', params, params2] as const
}

export function getDagsDagIdDagRunsDagRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDagsDagIdDagRunsDagRunIdMutationKey() {
  return ['dags', '/dags/{dag_id}/dagRuns/{dag_run_id}', 'DELETE'] as const
}

export function getDeleteDagsDagIdDagRunsDagRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDagsDagIdDagRunsDagRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).dagRuns(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDagsDagIdDagRunsDagRunIdMutationOptions<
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

export function getPatchDagsDagIdDagRunsDagRunIdMutationKey() {
  return ['dags', '/dags/{dag_id}/dagRuns/{dag_run_id}', 'PATCH'] as const
}

export function getPatchDagsDagIdDagRunsDagRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsDagIdDagRunsDagRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).dagRuns(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDagsDagIdDagRunsDagRunIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostDagsDagIdDagRunsDagRunIdClearMutationKey() {
  return ['dags', '/dags/{dag_id}/dagRuns/{dag_run_id}/clear', 'POST'] as const
}

export function getPostDagsDagIdDagRunsDagRunIdClearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDagsDagIdDagRunsDagRunIdClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).dagRuns(params2).clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDagsDagIdDagRunsDagRunIdClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['clear']['post']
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
  const mutationDefaults = getPostDagsDagIdDagRunsDagRunIdClearMutationOptions<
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

export function getPatchDagsDagIdDagRunsDagRunIdSetNoteMutationKey() {
  return ['dags', '/dags/{dag_id}/dagRuns/{dag_run_id}/setNote', 'PATCH'] as const
}

export function getPatchDagsDagIdDagRunsDagRunIdSetNoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsDagIdDagRunsDagRunIdSetNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .setNote.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagIdDagRunsDagRunIdSetNote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['setNote']['patch']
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
  const mutationDefaults = getPatchDagsDagIdDagRunsDagRunIdSetNoteMutationOptions<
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

export function getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationKey() {
  return ['dags', '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}', 'PATCH'] as const
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
            >['patch']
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
  const mutationDefaults = getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationOptions<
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

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/links',
    params,
    params2,
    params3,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['links']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['links']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['links']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['links']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['links']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['links']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['listMapped']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/listMapped',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['listMapped']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['listMapped']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .listMapped.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['listMapped']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['listMapped']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['listMapped']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['listMapped']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
  >[0],
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{task_try_number}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
            >['logs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .logs(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
                >['logs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
                >['logs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteMutationKey() {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/setNote',
    'PATCH',
  ] as const
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['setNote']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['setNote']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['setNote']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['setNote']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .setNote.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNote<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['setNote']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['setNote']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
            >['setNote']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
            >['setNote']['patch']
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
  const mutationDefaults =
    getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteMutationOptions<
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

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .xcomEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .xcomEntries(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationKey() {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    'PATCH',
  ] as const
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
            >['patch']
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
  const mutationDefaults =
    getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteMutationKey() {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/setNote',
    'PATCH',
  ] as const
}

export function getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['setNote']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
          >['setNote']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['setNote']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['setNote']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .setNote.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNote<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
        >['setNote']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
              >['setNote']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
            >['setNote']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
            >['setNote']['patch']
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
  const mutationDefaults =
    getPatchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/upstreamDatasetEvents',
    params,
    params2,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey>
  >({
    queryKey: getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .dagRuns(params2)
        .upstreamDatasetEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDagRunsDagRunIdUpstreamDatasetEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDagRunsDagRunIdUpstreamDatasetEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDagsDagIdDetailsQueryKey(params: Parameters<typeof client.dags>[0]) {
  return ['dags', '/dags/{dag_id}/details', params] as const
}

export function getDagsDagIdDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: Parameters<ReturnType<typeof client.dags>['details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdDetailsQueryKey>
  >({
    queryKey: getDagsDagIdDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDagsDagIdDetailsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDagsDagIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDagsDagIdDetailsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDagsDagIdTasksQueryKey(params: Parameters<typeof client.dags>[0]) {
  return ['dags', '/dags/{dag_id}/tasks', params] as const
}

export function getDagsDagIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: Parameters<ReturnType<typeof client.dags>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdTasksQueryKey>
  >({
    queryKey: getDagsDagIdTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDagsDagIdTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDagsDagIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDagsDagIdTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDagsDagIdTasksTaskIdQueryKey(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['tasks']>[0],
) {
  return ['dags', '/dags/{dag_id}/tasks/{task_id}', params, params2] as const
}

export function getDagsDagIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDagsDagIdTasksTaskIdQueryKey>
  >({
    queryKey: getDagsDagIdTasksTaskIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dags(params)
        .tasks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDagsDagIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDagsDagIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDagsDagIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dags>[0],
  params2: Parameters<ReturnType<typeof client.dags>['tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDagsDagIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDagsDagIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDagsDagIdUpdateTaskInstancesStateMutationKey() {
  return ['dags', '/dags/{dag_id}/updateTaskInstancesState', 'POST'] as const
}

export function getPostDagsDagIdUpdateTaskInstancesStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dags>['updateTaskInstancesState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dags>['updateTaskInstancesState']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dags>['updateTaskInstancesState']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dags>['updateTaskInstancesState']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDagsDagIdUpdateTaskInstancesStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags(params).updateTaskInstancesState.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDagsDagIdUpdateTaskInstancesState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.dags>['updateTaskInstancesState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dags>['updateTaskInstancesState']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dags>['updateTaskInstancesState']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.dags>['updateTaskInstancesState']['post']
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
  const mutationDefaults = getPostDagsDagIdUpdateTaskInstancesStateMutationOptions<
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

export function getPostDagsDagRunsListMutationKey() {
  return ['dags', '/dags/~/dagRuns/list', 'POST'] as const
}

export function getPostDagsDagRunsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dags)['~']['dagRuns']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dags)['~']['dagRuns']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.dags)['~']['dagRuns']['list']['post']>[0]
      options?: Parameters<(typeof client.dags)['~']['dagRuns']['list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDagsDagRunsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags['~'].dagRuns.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDagsDagRunsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dags)['~']['dagRuns']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.dags)['~']['dagRuns']['list']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.dags)['~']['dagRuns']['list']['post']>[0]
          options?: Parameters<(typeof client.dags)['~']['dagRuns']['list']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDagsDagRunsListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDagsDagRunsTaskInstancesListMutationKey() {
  return ['dags', '/dags/~/dagRuns/~/taskInstances/list', 'POST'] as const
}

export function getPostDagsDagRunsTaskInstancesListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']
      >[0]
      options?: Parameters<
        (typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDagsDagRunsTaskInstancesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dags['~'].dagRuns['~'].taskInstances.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDagsDagRunsTaskInstancesList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']
          >[0]
          options?: Parameters<
            (typeof client.dags)['~']['dagRuns']['~']['taskInstances']['list']['post']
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
  const mutationDefaults = getPostDagsDagRunsTaskInstancesListMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetsQueryKey(options?: Parameters<typeof client.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets', keyArgs] as const
}

export function getDatasetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsQueryKey>
  >({
    queryKey: getDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasets<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasets<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatasetsEventsQueryKey() {
  return ['datasets', '/datasets/events'] as const
}

export function getDatasetsEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.events.get>>['error'], null>,
>(options?: Parameters<typeof client.datasets.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsEventsQueryKey>
  >({
    queryKey: getDatasetsEventsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datasets.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatasetsUriQueryKey(params: Parameters<typeof client.datasets>[0]) {
  return ['datasets', '/datasets/{uri}', params] as const
}

export function getDatasetsUriQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsUriQueryKey>
  >({
    queryKey: getDatasetsUriQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetsUriQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetsUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetsUriQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventLogsQueryKey(options?: Parameters<typeof client.eventLogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventLogs', '/eventLogs', keyArgs] as const
}

export function getEventLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventLogs.get>>['error'], null>,
>(options?: Parameters<typeof client.eventLogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventLogsQueryKey>
  >({
    queryKey: getEventLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventLogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventLogs<
  TData = Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventLogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventLogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventLogs<
  TData = Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventLogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventLogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventLogsEventLogIdQueryKey(params: Parameters<typeof client.eventLogs>[0]) {
  return ['eventLogs', '/eventLogs/{event_log_id}', params] as const
}

export function getEventLogsEventLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eventLogs>[0],
  options?: Parameters<ReturnType<typeof client.eventLogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventLogsEventLogIdQueryKey>
  >({
    queryKey: getEventLogsEventLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .eventLogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventLogsEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eventLogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventLogsEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventLogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventLogsEventLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventLogsEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eventLogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventLogsEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventLogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventLogsEventLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getImportErrorsQueryKey(options?: Parameters<typeof client.importErrors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['importErrors', '/importErrors', keyArgs] as const
}

export function getImportErrorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.importErrors.get>>['error'], null>,
>(options?: Parameters<typeof client.importErrors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImportErrorsQueryKey>
  >({
    queryKey: getImportErrorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.importErrors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImportErrors<
  TData = Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.importErrors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImportErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.importErrors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImportErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImportErrors<
  TData = Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.importErrors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImportErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.importErrors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImportErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImportErrorsImportErrorIdQueryKey(
  params: Parameters<typeof client.importErrors>[0],
) {
  return ['importErrors', '/importErrors/{import_error_id}', params] as const
}

export function getImportErrorsImportErrorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.importErrors>[0],
  options?: Parameters<ReturnType<typeof client.importErrors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImportErrorsImportErrorIdQueryKey>
  >({
    queryKey: getImportErrorsImportErrorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .importErrors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useImportErrorsImportErrorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.importErrors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImportErrorsImportErrorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.importErrors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getImportErrorsImportErrorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseImportErrorsImportErrorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.importErrors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImportErrorsImportErrorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.importErrors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getImportErrorsImportErrorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPermissionsQueryKey(options?: Parameters<typeof client.permissions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permissions', '/permissions', keyArgs] as const
}

export function getPermissionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionsQueryKey>
  >({
    queryKey: getPermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPluginsQueryKey(options?: Parameters<typeof client.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins', keyArgs] as const
}

export function getPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsQueryKey>
  >({
    queryKey: getPluginsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsQueryKey(options?: Parameters<typeof client.pools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools', keyArgs] as const
}

export function getPoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(options?: Parameters<typeof client.pools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsQueryKey>
  >({
    queryKey: getPoolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePools<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePools<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPoolsMutationKey() {
  return ['pools', '/pools', 'POST'] as const
}

export function getPostPoolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pools.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pools.post>[0]
      options?: Parameters<typeof client.pools.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPools<
  TError = Exclude<Awaited<ReturnType<typeof client.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pools.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pools.post>[0]
          options?: Parameters<typeof client.pools.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPoolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPoolsPoolNameQueryKey(params: Parameters<typeof client.pools>[0]) {
  return ['pools', '/pools/{pool_name}', params] as const
}

export function getPoolsPoolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolNameQueryKey>
  >({
    queryKey: getPoolsPoolNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsPoolNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsPoolNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePoolsPoolNameMutationKey() {
  return ['pools', '/pools/{pool_name}', 'DELETE'] as const
}

export function getDeletePoolsPoolNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pools>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.pools>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pools(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pools>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.pools>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePoolsPoolNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPoolsPoolNameMutationKey() {
  return ['pools', '/pools/{pool_name}', 'PATCH'] as const
}

export function getPatchPoolsPoolNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pools>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pools>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pools>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.pools>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pools(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pools>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.pools>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPoolsPoolNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProvidersQueryKey() {
  return ['providers', '/providers'] as const
}

export function getProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersQueryKey>
  >({
    queryKey: getProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRolesQueryKey(options?: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
}

export function getRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >({
    queryKey: getRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRolesMutationKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function getPostRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.roles.post>[0]
          options?: Parameters<typeof client.roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesRoleNameQueryKey(params: Parameters<typeof client.roles>[0]) {
  return ['roles', '/roles/{role_name}', params] as const
}

export function getRolesRoleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesRoleNameQueryKey>
  >({
    queryKey: getRolesRoleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRolesRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesRoleNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRolesRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesRoleNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRolesRoleNameMutationKey() {
  return ['roles', '/roles/{role_name}', 'DELETE'] as const
}

export function getDeleteRolesRoleNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRolesRoleNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRolesRoleNameMutationKey() {
  return ['roles', '/roles/{role_name}', 'PATCH'] as const
}

export function getPatchRolesRoleNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRolesRoleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRolesRoleNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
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

export function getUsersUsernameQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}', params] as const
}

export function getUsersUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameQueryKey>
  >({
    queryKey: getUsersUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersUsernameMutationKey() {
  return ['users', '/users/{username}', 'DELETE'] as const
}

export function getDeleteUsersUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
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
    mutationKey: getDeleteUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUsernameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUsernameMutationKey() {
  return ['users', '/users/{username}', 'PATCH'] as const
}

export function getPatchUsersUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUsernameMutationOptions<TError, TOnMutateResult>(params)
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

export function getVariablesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(options?: Parameters<typeof client.variables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVariablesQueryKey>
  >({
    queryKey: getVariablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.variables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVariables<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVariables<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.variables.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.variables.post>[0]
          options?: Parameters<typeof client.variables.post>[1]
        },
        TOnMutateResult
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

export function getVariablesVariableKeyQueryKey(params: Parameters<typeof client.variables>[0]) {
  return ['variables', '/variables/{variable_key}', params] as const
}

export function getVariablesVariableKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: Parameters<ReturnType<typeof client.variables>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVariablesVariableKeyQueryKey>
  >({
    queryKey: getVariablesVariableKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .variables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVariablesVariableKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesVariableKeyQueryKey>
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
      ...getVariablesVariableKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVariablesVariableKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesVariableKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVariablesVariableKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteVariablesVariableKeyMutationKey() {
  return ['variables', '/variables/{variable_key}', 'DELETE'] as const
}

export function getDeleteVariablesVariableKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variables>[0]) {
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
    mutationKey: getDeleteVariablesVariableKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVariablesVariableKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPatchVariablesVariableKeyMutationKey() {
  return ['variables', '/variables/{variable_key}', 'PATCH'] as const
}

export function getPatchVariablesVariableKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variables>[0]) {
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
    mutationKey: getPatchVariablesVariableKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVariablesVariableKeyMutationOptions<TError, TOnMutateResult>(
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
