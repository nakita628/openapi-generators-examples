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

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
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

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions(options?: Parameters<typeof client.connections.get>[0]) {
  return {
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          ReturnType<typeof getConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connections.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.connections.post>[0]
            options?: Parameters<typeof client.connections.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.connections.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.connections.test.post>[0]
            options?: Parameters<typeof client.connections.test.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
) {
  return ['connections', '/connections/{connection_id}', toValue(params)] as const
}

export function getConnectionsConnectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionsConnectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .connections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionsConnectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectionsConnectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .connections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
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
      const { data, error } = await client.connections(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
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
      const { data, error } = await client.connections(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDagSourcesFileTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dagSources>[0]>,
) {
  return ['dagSources', '/dagSources/{file_token}', toValue(params)] as const
}

export function getDagSourcesFileTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dagSources>[0]>,
  options?: Parameters<ReturnType<typeof client.dagSources>['get']>[0],
) {
  return {
    queryKey: computed(() => getDagSourcesFileTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dagSources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDagSourcesFileToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dagSources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dagSources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDagSourcesFileTokenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDagSourcesFileTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dagSources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagWarningsQueryKey(options?: Parameters<typeof client.dagWarnings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dagWarnings', '/dagWarnings', keyArgs] as const
}

export function getDagWarningsQueryOptions(options?: Parameters<typeof client.dagWarnings.get>[0]) {
  return {
    queryKey: getDagWarningsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dagWarnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDagWarnings<
  TData = Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dagWarnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dagWarnings.get>>, { error: null }>['data'],
          ReturnType<typeof getDagWarningsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dagWarnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDagWarningsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dagWarnings.get({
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

export function getDagsQueryKey(options?: Parameters<typeof client.dags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dags', '/dags', keyArgs] as const
}

export function getDagsQueryOptions(options?: Parameters<typeof client.dags.get>[0]) {
  return {
    queryKey: getDagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDags<
  TData = Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dags.get>>, { error: null }>['data'],
          ReturnType<typeof getDagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dags.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dags.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dags.patch>[0]
            options: Parameters<typeof client.dags.patch>[1]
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

export function getDagsDagIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>) {
  return ['dags', '/dags/{dag_id}', toValue(params)] as const
}

export function getDagsDagIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: Parameters<ReturnType<typeof client.dags>['get']>[0],
) {
  return {
    queryKey: computed(() => getDagsDagIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDagsDagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDagsDagIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDagsDagIdMutationKey() {
  return ['dags', '/dags/{dag_id}', 'DELETE'] as const
}

export function getDeleteDagsDagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>) {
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
      const { data, error } = await client.dags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDagsDagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>) {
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
      const { data, error } = await client.dags(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDagsDagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>) {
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
      const { data, error } = await client
        .dags(toValue(params))
        .clearTaskInstances.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dags', '/dags/{dag_id}/dagRuns', toValue(params), keyArgs] as const
}

export function getDagsDagIdDagRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['get']>[0],
) {
  return {
    queryKey: computed(() => getDagsDagIdDagRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['dagRuns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdDagRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['dagRuns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDagsDagIdDagRunsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>) {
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
      const { data, error } = await client.dags(toValue(params)).dagRuns.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
) {
  return ['dags', '/dags/{dag_id}/dagRuns/{dag_run_id}', toValue(params), toValue(params2)] as const
}

export function getDagsDagIdDagRunsDagRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDagsDagIdDagRunsDagRunIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDagsDagIdDagRunsDagRunIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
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
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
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
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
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
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .clear.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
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
        .dags(toValue(params))
        .dagRuns(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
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
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/links',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['links']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
        .links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances(toValue(params3))
          .links.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['listMapped']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
        .listMapped.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances(toValue(params3))
          .listMapped.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
    >[0]
  >,
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{task_try_number}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
        .logs(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>['logs']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances(toValue(params3))
          .logs(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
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
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
        .xcomEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances(toValue(params3))
          .xcomEntries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))
        .xcomEntries(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances(toValue(params3))
          .xcomEntries(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >[0]
  >,
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .taskInstances(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >[0]
  >,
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
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >[0]
  >,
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
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .taskInstances(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.dags>['dagRuns']>['taskInstances']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
) {
  return [
    'dags',
    '/dags/{dag_id}/dagRuns/{dag_run_id}/upstreamDatasetEvents',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dags>['dagRuns']>['upstreamDatasetEvents']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .dagRuns(toValue(params2))
        .upstreamDatasetEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['dagRuns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dags>['dagRuns']
                >['upstreamDatasetEvents']['get']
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
                  ReturnType<typeof client.dags>['dagRuns']
                >['upstreamDatasetEvents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .dagRuns(toValue(params2))
          .upstreamDatasetEvents.get({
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

export function getDagsDagIdDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
) {
  return ['dags', '/dags/{dag_id}/details', toValue(params)] as const
}

export function getDagsDagIdDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: Parameters<ReturnType<typeof client.dags>['details']['get']>[0],
) {
  return {
    queryKey: computed(() => getDagsDagIdDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDagsDagIdDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagsDagIdTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
) {
  return ['dags', '/dags/{dag_id}/tasks', toValue(params)] as const
}

export function getDagsDagIdTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: Parameters<ReturnType<typeof client.dags>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getDagsDagIdTasksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dags>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDagsDagIdTasksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDagsDagIdTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['tasks']>[0]>,
) {
  return ['dags', '/dags/{dag_id}/tasks/{task_id}', toValue(params), toValue(params2)] as const
}

export function getDagsDagIdTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['tasks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDagsDagIdTasksTaskIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dags(toValue(params))
        .tasks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dags>['tasks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dags>['tasks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDagsDagIdTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDagsDagIdTasksTaskIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dags(toValue(params))
          .tasks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>) {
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
      const { data, error } = await client
        .dags(toValue(params))
        .updateTaskInstancesState.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getDatasetsQueryOptions(options?: Parameters<typeof client.datasets.get>[0]) {
  return {
    queryKey: getDatasetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatasets<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
          ReturnType<typeof getDatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatasetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.datasets.get({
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

export function getDatasetsEventsQueryKey() {
  return ['datasets', '/datasets/events'] as const
}

export function getDatasetsEventsQueryOptions(
  options?: Parameters<typeof client.datasets.events.get>[0],
) {
  return {
    queryKey: getDatasetsEventsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.datasets.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.datasets.events.get>>, { error: null }>['data'],
          ReturnType<typeof getDatasetsEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatasetsEventsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.datasets.events.get({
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

export function getDatasetsUriQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.datasets>[0]>,
) {
  return ['datasets', '/datasets/{uri}', toValue(params)] as const
}

export function getDatasetsUriQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.datasets>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatasetsUriQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .datasets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetsUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatasetsUriQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatasetsUriQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .datasets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventLogsQueryKey(options?: Parameters<typeof client.eventLogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventLogs', '/eventLogs', keyArgs] as const
}

export function getEventLogsQueryOptions(options?: Parameters<typeof client.eventLogs.get>[0]) {
  return {
    queryKey: getEventLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eventLogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventLogs<
  TData = Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventLogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.eventLogs.get>>, { error: null }>['data'],
          ReturnType<typeof getEventLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventLogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eventLogs.get({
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

export function getEventLogsEventLogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eventLogs>[0]>,
) {
  return ['eventLogs', '/eventLogs/{event_log_id}', toValue(params)] as const
}

export function getEventLogsEventLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eventLogs>[0]>,
  options?: Parameters<ReturnType<typeof client.eventLogs>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventLogsEventLogIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .eventLogs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventLogsEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.eventLogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventLogs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventLogsEventLogIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEventLogsEventLogIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .eventLogs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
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

export function getImportErrorsQueryKey(options?: Parameters<typeof client.importErrors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['importErrors', '/importErrors', keyArgs] as const
}

export function getImportErrorsQueryOptions(
  options?: Parameters<typeof client.importErrors.get>[0],
) {
  return {
    queryKey: getImportErrorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.importErrors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImportErrors<
  TData = Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.importErrors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.importErrors.get>>, { error: null }>['data'],
          ReturnType<typeof getImportErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.importErrors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImportErrorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.importErrors.get({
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

export function getImportErrorsImportErrorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.importErrors>[0]>,
) {
  return ['importErrors', '/importErrors/{import_error_id}', toValue(params)] as const
}

export function getImportErrorsImportErrorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.importErrors>[0]>,
  options?: Parameters<ReturnType<typeof client.importErrors>['get']>[0],
) {
  return {
    queryKey: computed(() => getImportErrorsImportErrorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .importErrors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.importErrors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.importErrors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportErrorsImportErrorIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getImportErrorsImportErrorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .importErrors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPermissionsQueryKey(options?: Parameters<typeof client.permissions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permissions', '/permissions', keyArgs] as const
}

export function getPermissionsQueryOptions(options?: Parameters<typeof client.permissions.get>[0]) {
  return {
    queryKey: getPermissionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
          ReturnType<typeof getPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPermissionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.permissions.get({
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

export function getPluginsQueryKey(options?: Parameters<typeof client.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins', keyArgs] as const
}

export function getPluginsQueryOptions(options?: Parameters<typeof client.plugins.get>[0]) {
  return {
    queryKey: getPluginsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          ReturnType<typeof getPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plugins.get({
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

export function getPoolsQueryKey(options?: Parameters<typeof client.pools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools', keyArgs] as const
}

export function getPoolsQueryOptions(options?: Parameters<typeof client.pools.get>[0]) {
  return {
    queryKey: getPoolsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePools<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
          ReturnType<typeof getPoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPoolsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pools.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pools.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pools.post>[0]
            options?: Parameters<typeof client.pools.post>[1]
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

export function getPoolsPoolNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
) {
  return ['pools', '/pools/{pool_name}', toValue(params)] as const
}

export function getPoolsPoolNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePoolsPoolNameMutationKey() {
  return ['pools', '/pools/{pool_name}', 'DELETE'] as const
}

export function getDeletePoolsPoolNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>) {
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
      const { data, error } = await client.pools(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>) {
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
      const { data, error } = await client.pools(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getProvidersQueryOptions(options?: Parameters<typeof client.providers.get>[0]) {
  return {
    queryKey: getProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
          ReturnType<typeof getProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.providers.get({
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

export function getRolesQueryKey(options?: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
}

export function getRolesQueryOptions(options?: Parameters<typeof client.roles.get>[0]) {
  return {
    queryKey: getRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roles.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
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

export function getRolesRoleNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
) {
  return ['roles', '/roles/{role_name}', toValue(params)] as const
}

export function getRolesRoleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getRolesRoleNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRolesRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRolesRoleNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRolesRoleNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRolesRoleNameMutationKey() {
  return ['roles', '/roles/{role_name}', 'DELETE'] as const
}

export function getDeleteRolesRoleNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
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
      const { data, error } = await client.roles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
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
      const { data, error } = await client.roles(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRolesRoleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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

export function getUsersUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}', toValue(params)] as const
}

export function getUsersUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUsersUsernameMutationKey() {
  return ['users', '/users/{username}', 'DELETE'] as const
}

export function getDeleteUsersUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVariablesQueryOptions(options?: Parameters<typeof client.variables.get>[0]) {
  return {
    queryKey: getVariablesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.variables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVariables<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
          ReturnType<typeof getVariablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVariablesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.variables.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.variables.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.variables.post>[0]
            options?: Parameters<typeof client.variables.post>[1]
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

export function getVariablesVariableKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
) {
  return ['variables', '/variables/{variable_key}', toValue(params)] as const
}

export function getVariablesVariableKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: Parameters<ReturnType<typeof client.variables>['get']>[0],
) {
  return {
    queryKey: computed(() => getVariablesVariableKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .variables(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVariablesVariableKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVariablesVariableKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVariablesVariableKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .variables(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>) {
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
      const { data, error } = await client.variables(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>) {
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
      const { data, error } = await client.variables(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVersionQueryOptions(options?: Parameters<typeof client.version.get>[0]) {
  return {
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          ReturnType<typeof getVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.version.get({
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
