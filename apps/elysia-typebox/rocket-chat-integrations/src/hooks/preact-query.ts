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

export function getApiKey() {
  return ['api'] as const
}

export function getHooksKey() {
  return ['hooks'] as const
}

export function getPostApiV1IntegrationsCreateMutationKey() {
  return ['api', '/api/v1/integrations.create', 'POST'] as const
}

export function getPostApiV1IntegrationsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['integrations.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['integrations.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IntegrationsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['integrations.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IntegrationsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['integrations.create']['post']>[0]
          options: Parameters<(typeof client.api.v1)['integrations.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1IntegrationsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1IntegrationsGetQueryKey(
  options: Parameters<(typeof client.api.v1)['integrations.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/integrations.get', keyArgs] as const
}

export function getApiV1IntegrationsGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['integrations.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1IntegrationsGetQueryKey>
  >({
    queryKey: getApiV1IntegrationsGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['integrations.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1IntegrationsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1IntegrationsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['integrations.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1IntegrationsGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1IntegrationsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1IntegrationsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['integrations.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1IntegrationsGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1IntegrationsHistoryQueryKey(
  options: Parameters<(typeof client.api.v1)['integrations.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/integrations.history', keyArgs] as const
}

export function getApiV1IntegrationsHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['integrations.history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1IntegrationsHistoryQueryKey>
  >({
    queryKey: getApiV1IntegrationsHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['integrations.history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1IntegrationsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1IntegrationsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['integrations.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1IntegrationsHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1IntegrationsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1IntegrationsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['integrations.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1IntegrationsHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1IntegrationsClearHistoryMutationKey() {
  return ['api', '/api/v1/integrations.clearHistory', 'POST'] as const
}

export function getPostApiV1IntegrationsClearHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.clearHistory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.clearHistory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['integrations.clearHistory']['post']>[0]
      options: Parameters<(typeof client.api.v1)['integrations.clearHistory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IntegrationsClearHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['integrations.clearHistory'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IntegrationsClearHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.clearHistory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.clearHistory']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['integrations.clearHistory']['post']>[0]
          options: Parameters<(typeof client.api.v1)['integrations.clearHistory']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1IntegrationsClearHistoryMutationOptions<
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

export function getPostApiV1IntegrationsReplayOutgoingMutationKey() {
  return ['api', '/api/v1/integrations.replayOutgoing', 'POST'] as const
}

export function getPostApiV1IntegrationsReplayOutgoingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.replayOutgoing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.replayOutgoing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['integrations.replayOutgoing']['post']>[0]
      options: Parameters<(typeof client.api.v1)['integrations.replayOutgoing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IntegrationsReplayOutgoingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['integrations.replayOutgoing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IntegrationsReplayOutgoing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.replayOutgoing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.replayOutgoing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['integrations.replayOutgoing']['post']>[0]
          options: Parameters<(typeof client.api.v1)['integrations.replayOutgoing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1IntegrationsReplayOutgoingMutationOptions<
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

export function getApiV1IntegrationsListQueryKey(
  options: Parameters<(typeof client.api.v1)['integrations.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/integrations.list', keyArgs] as const
}

export function getApiV1IntegrationsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['integrations.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1IntegrationsListQueryKey>
  >({
    queryKey: getApiV1IntegrationsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['integrations.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1IntegrationsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1IntegrationsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['integrations.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1IntegrationsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1IntegrationsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1IntegrationsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['integrations.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1IntegrationsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1IntegrationsUpdateMutationKey() {
  return ['api', '/api/v1/integrations.update', 'PUT'] as const
}

export function getPutApiV1IntegrationsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.update']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.update']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['integrations.update']['put']>[0]
      options: Parameters<(typeof client.api.v1)['integrations.update']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1IntegrationsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['integrations.update'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1IntegrationsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.update']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.update']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['integrations.update']['put']>[0]
          options: Parameters<(typeof client.api.v1)['integrations.update']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1IntegrationsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1IntegrationsRemoveMutationKey() {
  return ['api', '/api/v1/integrations.remove', 'POST'] as const
}

export function getPostApiV1IntegrationsRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['integrations.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['integrations.remove']['post']>[0]
      options: Parameters<(typeof client.api.v1)['integrations.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IntegrationsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['integrations.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IntegrationsRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['integrations.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['integrations.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['integrations.remove']['post']>[0]
          options: Parameters<(typeof client.api.v1)['integrations.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1IntegrationsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHooksIntegrationIdTokenQueryKey(
  params: Parameters<typeof client.hooks>[0],
  params2: Parameters<ReturnType<typeof client.hooks>>[0],
) {
  return ['hooks', '/hooks/{integrationId}/{token}', params, params2] as const
}

export function getHooksIntegrationIdTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hooks>[0],
  params2: Parameters<ReturnType<typeof client.hooks>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.hooks>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHooksIntegrationIdTokenQueryKey>
  >({
    queryKey: getHooksIntegrationIdTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hooks(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHooksIntegrationIdToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hooks>[0],
  params2: Parameters<ReturnType<typeof client.hooks>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHooksIntegrationIdTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.hooks>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHooksIntegrationIdTokenQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHooksIntegrationIdToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hooks>[0],
  params2: Parameters<ReturnType<typeof client.hooks>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHooksIntegrationIdTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.hooks>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHooksIntegrationIdTokenQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostHooksIntegrationIdTokenMutationKey() {
  return ['hooks', '/hooks/{integrationId}/{token}', 'POST'] as const
}

export function getPostHooksIntegrationIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hooks>[0],
  params2: Parameters<ReturnType<typeof client.hooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.hooks>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.hooks>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHooksIntegrationIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHooksIntegrationIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hooks>[0],
  params2: Parameters<ReturnType<typeof client.hooks>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.hooks>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.hooks>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.hooks>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHooksIntegrationIdTokenMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1OauthAppsCreateMutationKey() {
  return ['api', '/api/v1/oauth-apps.create', 'POST'] as const
}

export function getPostApiV1OauthAppsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['oauth-apps.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['oauth-apps.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OauthAppsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['oauth-apps.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OauthAppsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['oauth-apps.create']['post']>[0]
          options: Parameters<(typeof client.api.v1)['oauth-apps.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OauthAppsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1OauthAppsUpdateMutationKey() {
  return ['api', '/api/v1/oauth-apps.update', 'POST'] as const
}

export function getPostApiV1OauthAppsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['oauth-apps.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['oauth-apps.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OauthAppsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['oauth-apps.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OauthAppsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['oauth-apps.update']['post']>[0]
          options: Parameters<(typeof client.api.v1)['oauth-apps.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OauthAppsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1OauthAppsListQueryKey() {
  return ['api', '/api/v1/oauth-apps.list'] as const
}

export function getApiV1OauthAppsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['oauth-apps.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OauthAppsListQueryKey>
  >({
    queryKey: getApiV1OauthAppsListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['oauth-apps.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OauthAppsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OauthAppsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['oauth-apps.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1OauthAppsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1OauthAppsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OauthAppsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['oauth-apps.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1OauthAppsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1OauthAppsGetQueryKey(
  options: Parameters<(typeof client.api.v1)['oauth-apps.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/oauth-apps.get', keyArgs] as const
}

export function getApiV1OauthAppsGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['oauth-apps.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OauthAppsGetQueryKey>
  >({
    queryKey: getApiV1OauthAppsGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['oauth-apps.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OauthAppsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OauthAppsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['oauth-apps.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1OauthAppsGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1OauthAppsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OauthAppsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['oauth-apps.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1OauthAppsGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1OauthAppsDeleteMutationKey() {
  return ['api', '/api/v1/oauth-apps.delete', 'POST'] as const
}

export function getPostApiV1OauthAppsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['oauth-apps.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['oauth-apps.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OauthAppsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['oauth-apps.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OauthAppsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-apps.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['oauth-apps.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1)['oauth-apps.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OauthAppsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
