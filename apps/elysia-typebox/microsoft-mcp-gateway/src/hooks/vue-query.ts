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

export function getAdaptersQueryOptions(options?: Parameters<typeof client.adapters.get>[0]) {
  return {
    queryKey: getAdaptersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.adapters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdapters<
  TData = Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adapters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.adapters.get>>, { error: null }>['data'],
          ReturnType<typeof getAdaptersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdaptersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.adapters.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.adapters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.adapters.post>[0]
            options?: Parameters<typeof client.adapters.post>[1]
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

export function getAdaptersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
) {
  return ['adapters', '/adapters/{name}', toValue(params)] as const
}

export function getAdaptersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: Parameters<ReturnType<typeof client.adapters>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdaptersNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .adapters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdaptersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adapters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdaptersNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdaptersNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .adapters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAdaptersNameMutationKey() {
  return ['adapters', '/adapters/{name}', 'PUT'] as const
}

export function getPutAdaptersNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>) {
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
      const { data, error } = await client.adapters(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdaptersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adapters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>) {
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
      const { data, error } = await client.adapters(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdaptersNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
) {
  return ['adapters', '/adapters/{name}/status', toValue(params)] as const
}

export function getAdaptersNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: Parameters<ReturnType<typeof client.adapters>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdaptersNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .adapters(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adapters>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdaptersNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdaptersNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .adapters(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdaptersNameLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
) {
  return ['adapters', '/adapters/{name}/logs', toValue(params)] as const
}

export function getAdaptersNameLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: Parameters<ReturnType<typeof client.adapters>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdaptersNameLogsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .adapters(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adapters>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdaptersNameLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adapters>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdaptersNameLogsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .adapters(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsQueryKey() {
  return ['tools', '/tools'] as const
}

export function getToolsQueryOptions(options?: Parameters<typeof client.tools.get>[0]) {
  return {
    queryKey: getToolsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
          ReturnType<typeof getToolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tools.post>[0]
            options?: Parameters<typeof client.tools.post>[1]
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

export function getToolsNameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>) {
  return ['tools', '/tools/{name}', toValue(params)] as const
}

export function getToolsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['get']>[0],
) {
  return {
    queryKey: computed(() => getToolsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutToolsNameMutationKey() {
  return ['tools', '/tools/{name}', 'PUT'] as const
}

export function getPutToolsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>) {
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
      const { data, error } = await client.tools(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>) {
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
      const { data, error } = await client.tools(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteToolsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getToolsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
) {
  return ['tools', '/tools/{name}/status', toValue(params)] as const
}

export function getToolsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolsNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsNameLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/{name}/logs', toValue(params), keyArgs] as const
}

export function getToolsNameLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolsNameLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsNameLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsNameLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mcp.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mcp.post>[0]
            options: Parameters<typeof client.mcp.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>) {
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
      const { data, error } = await client.adapters(toValue(params)).mcp.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.adapters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
