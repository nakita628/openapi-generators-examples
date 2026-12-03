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

export function getAdaptersKey() {
  return ['adapters'] as const
}

export function getMcpKey() {
  return ['mcp'] as const
}

export function getToolsKey() {
  return ['tools'] as const
}

export function getAdaptersQueryKey() {
  return ['adapters', '/adapters'] as const
}

export function getAdaptersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adapters.get>>['error'], null>,
>(options?: Parameters<typeof client.adapters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdaptersQueryKey>
  >({
    queryKey: getAdaptersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.adapters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdapters<
  TData = Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adapters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdaptersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdapters<
  TData = Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adapters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdaptersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdaptersMutationKey() {
  return ['adapters', '/adapters', 'POST'] as const
}

export function getPostAdaptersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.adapters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.adapters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.adapters.post>[0]
      options?: Parameters<typeof client.adapters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdaptersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adapters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdapters<
  TError = Exclude<Awaited<ReturnType<typeof client.adapters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.adapters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.adapters.post>[0]
          options?: Parameters<typeof client.adapters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdaptersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdaptersNameQueryKey(params: Parameters<typeof client.adapters>[0]) {
  return ['adapters', '/adapters/{name}', params] as const
}

export function getAdaptersNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: Parameters<ReturnType<typeof client.adapters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdaptersNameQueryKey>
  >({
    queryKey: getAdaptersNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adapters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdaptersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdaptersNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdaptersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdaptersNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAdaptersNameMutationKey() {
  return ['adapters', '/adapters/{name}', 'PUT'] as const
}

export function getPutAdaptersNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adapters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adapters>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adapters>['put']>[0]
      options?: Parameters<ReturnType<typeof client.adapters>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdaptersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adapters(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdaptersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adapters>['put']>[0]
          options?: Parameters<ReturnType<typeof client.adapters>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdaptersNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdaptersNameMutationKey() {
  return ['adapters', '/adapters/{name}', 'DELETE'] as const
}

export function getDeleteAdaptersNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adapters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adapters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.adapters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.adapters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdaptersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adapters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdaptersName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.adapters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.adapters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdaptersNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdaptersNameStatusQueryKey(params: Parameters<typeof client.adapters>[0]) {
  return ['adapters', '/adapters/{name}/status', params] as const
}

export function getAdaptersNameStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: Parameters<ReturnType<typeof client.adapters>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdaptersNameStatusQueryKey>
  >({
    queryKey: getAdaptersNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adapters(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdaptersNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdaptersNameStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdaptersNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdaptersNameStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdaptersNameLogsQueryKey(params: Parameters<typeof client.adapters>[0]) {
  return ['adapters', '/adapters/{name}/logs', params] as const
}

export function getAdaptersNameLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: Parameters<ReturnType<typeof client.adapters>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdaptersNameLogsQueryKey>
  >({
    queryKey: getAdaptersNameLogsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adapters(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdaptersNameLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersNameLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdaptersNameLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdaptersNameLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdaptersNameLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdaptersNameLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getToolsQueryKey() {
  return ['tools', '/tools'] as const
}

export function getToolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(options?: Parameters<typeof client.tools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolsQueryKey>
  >({
    queryKey: getToolsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostToolsMutationKey() {
  return ['tools', '/tools', 'POST'] as const
}

export function getPostToolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tools.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tools.post>[0]
      options?: Parameters<typeof client.tools.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTools<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tools.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tools.post>[0]
          options?: Parameters<typeof client.tools.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostToolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsNameQueryKey(params: Parameters<typeof client.tools>[0]) {
  return ['tools', '/tools/{name}', params] as const
}

export function getToolsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolsNameQueryKey>
  >({
    queryKey: getToolsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToolsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutToolsNameMutationKey() {
  return ['tools', '/tools/{name}', 'PUT'] as const
}

export function getPutToolsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tools>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tools>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tools>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tools>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tools>['put']>[0]
          options?: Parameters<ReturnType<typeof client.tools>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutToolsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteToolsNameMutationKey() {
  return ['tools', '/tools/{name}', 'DELETE'] as const
}

export function getDeleteToolsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tools>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tools>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tools>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteToolsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteToolsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tools>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tools>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteToolsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsNameStatusQueryKey(params: Parameters<typeof client.tools>[0]) {
  return ['tools', '/tools/{name}/status', params] as const
}

export function getToolsNameStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsNameStatusQueryKey>
  >({
    queryKey: getToolsNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolsNameStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToolsNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolsNameStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getToolsNameLogsQueryKey(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/{name}/logs', params, keyArgs] as const
}

export function getToolsNameLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsNameLogsQueryKey>
  >({
    queryKey: getToolsNameLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsNameLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsNameLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolsNameLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToolsNameLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsNameLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolsNameLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMcpMutationKey() {
  return ['mcp', '/mcp', 'POST'] as const
}

export function getPostMcpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mcp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mcp.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.mcp.post>[0]; options: Parameters<typeof client.mcp.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostMcpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mcp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMcp<
  TError = Exclude<Awaited<ReturnType<typeof client.mcp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mcp.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mcp.post>[0]
          options: Parameters<typeof client.mcp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMcpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdaptersNameMcpMutationKey() {
  return ['adapters', '/adapters/{name}/mcp', 'POST'] as const
}

export function getPostAdaptersNameMcpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['mcp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adapters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adapters>['mcp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adapters>['mcp']['post']>[0]
      options: Parameters<ReturnType<typeof client.adapters>['mcp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdaptersNameMcpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adapters(params).mcp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdaptersNameMcp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['mcp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adapters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adapters>['mcp']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adapters>['mcp']['post']>[0]
          options: Parameters<ReturnType<typeof client.adapters>['mcp']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdaptersNameMcpMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
