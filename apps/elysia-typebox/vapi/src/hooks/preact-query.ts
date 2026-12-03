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

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAssistantKey() {
  return ['assistant'] as const
}

export function getCallKey() {
  return ['call'] as const
}

export function getCampaignKey() {
  return ['campaign'] as const
}

export function getChatKey() {
  return ['chat'] as const
}

export function getEvalKey() {
  return ['eval'] as const
}

export function getFileKey() {
  return ['file'] as const
}

export function getObservabilityKey() {
  return ['observability'] as const
}

export function getPhoneNumberKey() {
  return ['phone-number'] as const
}

export function getProviderKey() {
  return ['provider'] as const
}

export function getReportingKey() {
  return ['reporting'] as const
}

export function getSessionKey() {
  return ['session'] as const
}

export function getSquadKey() {
  return ['squad'] as const
}

export function getStructuredOutputKey() {
  return ['structured-output'] as const
}

export function getToolKey() {
  return ['tool'] as const
}

export function getTrafficAllocationsKey() {
  return ['traffic-allocations'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getAssistantQueryKey(options?: Parameters<typeof client.assistant.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assistant', '/assistant', keyArgs] as const
}

export function getAssistantQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.get>>['error'], null>,
>(options?: Parameters<typeof client.assistant.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssistantQueryKey>
  >({
    queryKey: getAssistantQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assistant.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssistant<
  TData = Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssistantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assistant.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssistantQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssistant<
  TData = Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssistantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assistant.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssistantQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssistantMutationKey() {
  return ['assistant', '/assistant', 'POST'] as const
}

export function getPostAssistantMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assistant.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assistant.post>[0]
      options?: Parameters<typeof client.assistant.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssistantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssistant<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.assistant.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.assistant.post>[0]
          options?: Parameters<typeof client.assistant.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssistantMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssistantIdQueryKey(params: Parameters<typeof client.assistant>[0]) {
  return ['assistant', '/assistant/{id}', params] as const
}

export function getAssistantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: Parameters<ReturnType<typeof client.assistant>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssistantIdQueryKey>
  >({
    queryKey: getAssistantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assistant(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssistantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssistantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assistant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssistantIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssistantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssistantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assistant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssistantIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAssistantIdMutationKey() {
  return ['assistant', '/assistant/{id}', 'DELETE'] as const
}

export function getDeleteAssistantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assistant>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assistant>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assistant>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assistant>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssistantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssistantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assistant>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.assistant>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.assistant>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssistantIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAssistantIdMutationKey() {
  return ['assistant', '/assistant/{id}', 'PATCH'] as const
}

export function getPatchAssistantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assistant>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assistant>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assistant>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.assistant>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAssistantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAssistantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assistant>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.assistant>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.assistant>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAssistantIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSquadQueryKey(options?: Parameters<typeof client.squad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['squad', '/squad', keyArgs] as const
}

export function getSquadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.squad.get>>['error'], null>,
>(options?: Parameters<typeof client.squad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSquadQueryKey>
  >({
    queryKey: getSquadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.squad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSquad<
  TData = Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.squad.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSquadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.squad.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSquadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSquad<
  TData = Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.squad.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSquadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.squad.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSquadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSquadMutationKey() {
  return ['squad', '/squad', 'POST'] as const
}

export function getPostSquadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.squad.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.squad.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.squad.post>[0]
      options?: Parameters<typeof client.squad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSquadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.squad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSquad<
  TError = Exclude<Awaited<ReturnType<typeof client.squad.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.squad.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.squad.post>[0]
          options?: Parameters<typeof client.squad.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSquadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSquadIdQueryKey(params: Parameters<typeof client.squad>[0]) {
  return ['squad', '/squad/{id}', params] as const
}

export function getSquadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.squad>[0],
  options?: Parameters<ReturnType<typeof client.squad>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSquadIdQueryKey>
  >({
    queryKey: getSquadIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .squad(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSquadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSquadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.squad>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSquadIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSquadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSquadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.squad>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSquadIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSquadIdMutationKey() {
  return ['squad', '/squad/{id}', 'DELETE'] as const
}

export function getDeleteSquadIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.squad>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.squad>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.squad>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.squad>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSquadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.squad(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSquadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.squad>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.squad>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.squad>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSquadIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSquadIdMutationKey() {
  return ['squad', '/squad/{id}', 'PATCH'] as const
}

export function getPatchSquadIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.squad>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.squad>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.squad>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.squad>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSquadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.squad(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSquadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.squad>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.squad>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.squad>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSquadIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallQueryKey(options?: Parameters<typeof client.call.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call', '/call', keyArgs] as const
}

export function getCallQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call.get>>['error'], null>,
>(options?: Parameters<typeof client.call.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallQueryKey>
  >({
    queryKey: getCallQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.call.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCall<
  TData = Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.call.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCall<
  TData = Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.call.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCallMutationKey() {
  return ['call', '/call', 'POST'] as const
}

export function getPostCallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.call.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.call.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.call.post>[0]
      options?: Parameters<typeof client.call.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.call.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCall<
  TError = Exclude<Awaited<ReturnType<typeof client.call.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.call.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.call.post>[0]
          options?: Parameters<typeof client.call.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallIdQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}', params] as const
}

export function getCallIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdQueryKey>
  >({
    queryKey: getCallIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCallIdMutationKey() {
  return ['call', '/call/{id}', 'DELETE'] as const
}

export function getDeleteCallIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.call>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.call>['delete']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.call>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.call>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCallIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.call(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCallId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.call>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.call>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCallIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCallIdMutationKey() {
  return ['call', '/call/{id}', 'PATCH'] as const
}

export function getPatchCallIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.call>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.call>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.call>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.call>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCallIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.call(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCallId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.call>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.call>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCallIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallIdMonoRecordingQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/mono-recording', params] as const
}

export function getCallIdMonoRecordingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['mono-recording']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdMonoRecordingQueryKey>
  >({
    queryKey: getCallIdMonoRecordingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        ['mono-recording'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallIdMonoRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdMonoRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['mono-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCallIdMonoRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCallIdMonoRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdMonoRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['mono-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCallIdMonoRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCallIdStereoRecordingQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/stereo-recording', params] as const
}

export function getCallIdStereoRecordingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['stereo-recording']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdStereoRecordingQueryKey>
  >({
    queryKey: getCallIdStereoRecordingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        ['stereo-recording'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallIdStereoRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdStereoRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['stereo-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCallIdStereoRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCallIdStereoRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdStereoRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['stereo-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCallIdStereoRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCallIdVideoRecordingQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/video-recording', params] as const
}

export function getCallIdVideoRecordingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['video-recording']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdVideoRecordingQueryKey>
  >({
    queryKey: getCallIdVideoRecordingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        ['video-recording'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallIdVideoRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdVideoRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['video-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCallIdVideoRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCallIdVideoRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdVideoRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['video-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCallIdVideoRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCallIdCustomerRecordingQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/customer-recording', params] as const
}

export function getCallIdCustomerRecordingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['customer-recording']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdCustomerRecordingQueryKey>
  >({
    queryKey: getCallIdCustomerRecordingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        ['customer-recording'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallIdCustomerRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdCustomerRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['customer-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCallIdCustomerRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCallIdCustomerRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdCustomerRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['customer-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCallIdCustomerRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCallIdAssistantRecordingQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/assistant-recording', params] as const
}

export function getCallIdAssistantRecordingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['assistant-recording']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdAssistantRecordingQueryKey>
  >({
    queryKey: getCallIdAssistantRecordingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        ['assistant-recording'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallIdAssistantRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdAssistantRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['assistant-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCallIdAssistantRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCallIdAssistantRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdAssistantRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['assistant-recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCallIdAssistantRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCallIdPcapQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/pcap', params] as const
}

export function getCallIdPcapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['pcap']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdPcapQueryKey>
  >({
    queryKey: getCallIdPcapQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        .pcap.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallIdPcap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdPcapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['pcap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallIdPcapQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallIdPcap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdPcapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['pcap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallIdPcapQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCallIdCallLogsQueryKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/call-logs', params] as const
}

export function getCallIdCallLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: Parameters<ReturnType<typeof client.call>['call-logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallIdCallLogsQueryKey>
  >({
    queryKey: getCallIdCallLogsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call(params)
        ['call-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallIdCallLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdCallLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['call-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallIdCallLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallIdCallLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallIdCallLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call>['call-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallIdCallLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChatQueryKey(options?: Parameters<typeof client.chat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat', keyArgs] as const
}

export function getChatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(options?: Parameters<typeof client.chat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatQueryKey>
  >({
    queryKey: getChatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChat<
  TData = Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChat<
  TData = Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChatMutationKey() {
  return ['chat', '/chat', 'POST'] as const
}

export function getPostChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.post>[0]
      options?: Parameters<typeof client.chat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChat<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chat.post>[0]
          options?: Parameters<typeof client.chat.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChatIdQueryKey(params: Parameters<typeof client.chat>[0]) {
  return ['chat', '/chat/{id}', params] as const
}

export function getChatIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chat>[0],
  options?: Parameters<ReturnType<typeof client.chat>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatIdQueryKey>
  >({
    queryKey: getChatIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .chat(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chat>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChatIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chat>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChatIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteChatIdMutationKey() {
  return ['chat', '/chat/{id}', 'DELETE'] as const
}

export function getDeleteChatIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.chat>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.chat>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.chat>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.chat>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.chat>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chat>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.chat>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.chat>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChatIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatResponsesMutationKey() {
  return ['chat', '/chat/responses', 'POST'] as const
}

export function getPostChatResponsesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.responses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.responses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.responses.post>[0]
      options?: Parameters<typeof client.chat.responses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatResponsesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.responses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatResponses<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.responses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.responses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chat.responses.post>[0]
          options?: Parameters<typeof client.chat.responses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatResponsesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignQueryKey(options?: Parameters<typeof client.campaign.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaign', '/campaign', keyArgs] as const
}

export function getCampaignQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.get>>['error'], null>,
>(options?: Parameters<typeof client.campaign.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignQueryKey>
  >({
    queryKey: getCampaignQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.campaign.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCampaign<
  TData = Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCampaignQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCampaign<
  TData = Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCampaignQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCampaignMutationKey() {
  return ['campaign', '/campaign', 'POST'] as const
}

export function getPostCampaignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.campaign.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.campaign.post>[0]
      options?: Parameters<typeof client.campaign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.campaign.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.campaign.post>[0]
          options?: Parameters<typeof client.campaign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCampaignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CampaignQueryKey(options?: Parameters<typeof client.v2.campaign.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/campaign', keyArgs] as const
}

export function getV2CampaignQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.campaign.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CampaignQueryKey>
  >({
    queryKey: getV2CampaignQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.campaign.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Campaign<
  TData = Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CampaignQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Campaign<
  TData = Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CampaignQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2CampaignMutationKey() {
  return ['v2', '/v2/campaign', 'POST'] as const
}

export function getPostV2CampaignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.campaign.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.campaign.post>[0]
      options?: Parameters<typeof client.v2.campaign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CampaignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.campaign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Campaign<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.campaign.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.campaign.post>[0]
          options?: Parameters<typeof client.v2.campaign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CampaignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CampaignIdQueryKey(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: Parameters<ReturnType<typeof client.v2.campaign>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/campaign/{id}', params, keyArgs] as const
}

export function getV2CampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: Parameters<ReturnType<typeof client.v2.campaign>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CampaignIdQueryKey>
  >({
    queryKey: getV2CampaignIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .campaign(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.campaign>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CampaignIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.campaign>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CampaignIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2CampaignIdMutationKey() {
  return ['v2', '/v2/campaign/{id}', 'DELETE'] as const
}

export function getDeleteV2CampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.campaign(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CampaignIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2CampaignIdMutationKey() {
  return ['v2', '/v2/campaign/{id}', 'PATCH'] as const
}

export function getPatchV2CampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.campaign(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2CampaignIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignIdQueryKey(params: Parameters<typeof client.campaign>[0]) {
  return ['campaign', '/campaign/{id}', params] as const
}

export function getCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: Parameters<ReturnType<typeof client.campaign>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignIdQueryKey>
  >({
    queryKey: getCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .campaign(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaign>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCampaignIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaign>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCampaignIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCampaignIdMutationKey() {
  return ['campaign', '/campaign/{id}', 'DELETE'] as const
}

export function getDeleteCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaign>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaign>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaign>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.campaign>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaign(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaign>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaign>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.campaign>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.campaign>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCampaignIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCampaignIdMutationKey() {
  return ['campaign', '/campaign/{id}', 'PATCH'] as const
}

export function getPatchCampaignIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaign>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaign>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.campaign>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaign(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCampaignId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaign>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.campaign>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.campaign>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCampaignIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CampaignIdContactsQueryKey(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: Parameters<ReturnType<typeof client.v2.campaign>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/campaign/{id}/contacts', params, keyArgs] as const
}

export function getV2CampaignIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: Parameters<ReturnType<typeof client.v2.campaign>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CampaignIdContactsQueryKey>
  >({
    queryKey: getV2CampaignIdContactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .campaign(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CampaignIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CampaignIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.campaign>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CampaignIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CampaignIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CampaignIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.campaign>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CampaignIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSessionQueryKey(options?: Parameters<typeof client.session.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['session', '/session', keyArgs] as const
}

export function getSessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(options?: Parameters<typeof client.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionQueryKey>
  >({
    queryKey: getSessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSession<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSession<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSessionMutationKey() {
  return ['session', '/session', 'POST'] as const
}

export function getPostSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.session.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.session.post>[0]
      options?: Parameters<typeof client.session.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.session.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.session.post>[0]
          options?: Parameters<typeof client.session.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionIdQueryKey(params: Parameters<typeof client.session>[0]) {
  return ['session', '/session/{id}', params] as const
}

export function getSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.session>[0],
  options?: Parameters<ReturnType<typeof client.session>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.session>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionIdQueryKey>
  >({
    queryKey: getSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .session(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.session>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSessionIdMutationKey() {
  return ['session', '/session/{id}', 'DELETE'] as const
}

export function getDeleteSessionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.session>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.session>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.session>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.session>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.session(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.session>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.session>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSessionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSessionIdMutationKey() {
  return ['session', '/session/{id}', 'PATCH'] as const
}

export function getPatchSessionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.session>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.session>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.session>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.session>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.session(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.session>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.session>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.session>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSessionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrafficAllocationsQueryKey(
  options?: Parameters<(typeof client)['traffic-allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-allocations', '/traffic-allocations', keyArgs] as const
}

export function getTrafficAllocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['traffic-allocations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficAllocationsQueryKey>
  >({
    queryKey: getTrafficAllocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['traffic-allocations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrafficAllocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['traffic-allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrafficAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrafficAllocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['traffic-allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrafficAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTrafficAllocationsMutationKey() {
  return ['traffic-allocations', '/traffic-allocations', 'POST'] as const
}

export function getPostTrafficAllocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['traffic-allocations']['post']>[0]
      options?: Parameters<(typeof client)['traffic-allocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrafficAllocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['traffic-allocations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrafficAllocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-allocations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['traffic-allocations']['post']>[0]
          options?: Parameters<(typeof client)['traffic-allocations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrafficAllocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrafficAllocationsLatestQueryKey(
  options: Parameters<(typeof client)['traffic-allocations']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-allocations', '/traffic-allocations/latest', keyArgs] as const
}

export function getTrafficAllocationsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['traffic-allocations']['latest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficAllocationsLatestQueryKey>
  >({
    queryKey: getTrafficAllocationsLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['traffic-allocations'].latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrafficAllocationsLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['traffic-allocations']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrafficAllocationsLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrafficAllocationsLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['traffic-allocations']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrafficAllocationsLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrafficAllocationsMetricsQueryKey(
  options: Parameters<(typeof client)['traffic-allocations']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-allocations', '/traffic-allocations/metrics', keyArgs] as const
}

export function getTrafficAllocationsMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['traffic-allocations']['metrics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficAllocationsMetricsQueryKey>
  >({
    queryKey: getTrafficAllocationsMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['traffic-allocations'].metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrafficAllocationsMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['traffic-allocations']['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrafficAllocationsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrafficAllocationsMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['traffic-allocations']['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrafficAllocationsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrafficAllocationsIdQueryKey(
  params: Parameters<(typeof client)['traffic-allocations']>[0],
) {
  return ['traffic-allocations', '/traffic-allocations/{id}', params] as const
}

export function getTrafficAllocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-allocations']>[0],
  options?: Parameters<ReturnType<(typeof client)['traffic-allocations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficAllocationsIdQueryKey>
  >({
    queryKey: getTrafficAllocationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['traffic-allocations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrafficAllocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-allocations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['traffic-allocations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrafficAllocationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrafficAllocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-allocations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficAllocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['traffic-allocations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrafficAllocationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPhoneNumberQueryKey(
  options?: Parameters<(typeof client)['phone-number']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-number', '/phone-number', keyArgs] as const
}

export function getPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['phone-number']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['phone-number']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberQueryKey>
  >({
    queryKey: getPhoneNumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-number'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['phone-number']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['phone-number']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPhoneNumberMutationKey() {
  return ['phone-number', '/phone-number', 'POST'] as const
}

export function getPostPhoneNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['phone-number']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-number']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumber<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-number']['post']>[0]
          options?: Parameters<(typeof client)['phone-number']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PhoneNumberQueryKey(
  options?: Parameters<(typeof client.v2)['phone-number']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/phone-number', keyArgs] as const
}

export function getV2PhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['phone-number']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PhoneNumberQueryKey>
  >({
    queryKey: getV2PhoneNumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['phone-number'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['phone-number']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['phone-number']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPhoneNumberIdQueryKey(params: Parameters<(typeof client)['phone-number']>[0]) {
  return ['phone-number', '/phone-number/{id}', params] as const
}

export function getPhoneNumberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberIdQueryKey>
  >({
    queryKey: getPhoneNumberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-number'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePhoneNumberIdMutationKey() {
  return ['phone-number', '/phone-number/{id}', 'DELETE'] as const
}

export function getDeletePhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-number']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneNumberIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPhoneNumberIdMutationKey() {
  return ['phone-number', '/phone-number/{id}', 'PATCH'] as const
}

export function getPatchPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-number']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneNumberIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolQueryKey(options?: Parameters<typeof client.tool.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tool', '/tool', keyArgs] as const
}

export function getToolQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tool.get>>['error'], null>,
>(options?: Parameters<typeof client.tool.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolQueryKey>
  >({
    queryKey: getToolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tool.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTool<
  TData = Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tool.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tool.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTool<
  TData = Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tool.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tool.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostToolMutationKey() {
  return ['tool', '/tool', 'POST'] as const
}

export function getPostToolMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tool.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tool.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tool.post>[0]
      options?: Parameters<typeof client.tool.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tool.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTool<
  TError = Exclude<Awaited<ReturnType<typeof client.tool.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tool.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tool.post>[0]
          options?: Parameters<typeof client.tool.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostToolMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolIdQueryKey(params: Parameters<typeof client.tool>[0]) {
  return ['tool', '/tool/{id}', params] as const
}

export function getToolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tool>[0],
  options?: Parameters<ReturnType<typeof client.tool>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolIdQueryKey>
  >({
    queryKey: getToolIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tool(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tool>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tool>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteToolIdMutationKey() {
  return ['tool', '/tool/{id}', 'DELETE'] as const
}

export function getDeleteToolIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tool>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tool>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tool>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tool>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteToolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tool(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteToolId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tool>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tool>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tool>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteToolIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchToolIdMutationKey() {
  return ['tool', '/tool/{id}', 'PATCH'] as const
}

export function getPatchToolIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tool>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tool>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tool>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tool>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchToolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tool(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchToolId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tool>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tool>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tool>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchToolIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFileQueryKey(options?: Parameters<typeof client.file.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file', '/file', keyArgs] as const
}

export function getFileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file.get>>['error'], null>,
>(options?: Parameters<typeof client.file.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFileQueryKey>
  >({
    queryKey: getFileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFile<
  TData = Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFile<
  TData = Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFileMutationKey() {
  return ['file', '/file', 'POST'] as const
}

export function getPostFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.file.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.file.post>[0]
      options?: Parameters<typeof client.file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFile<
  TError = Exclude<Awaited<ReturnType<typeof client.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.file.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.file.post>[0]
          options?: Parameters<typeof client.file.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFileIdQueryKey(params: Parameters<typeof client.file>[0]) {
  return ['file', '/file/{id}', params] as const
}

export function getFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.file>[0],
  options?: Parameters<ReturnType<typeof client.file>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFileIdQueryKey>
  >({
    queryKey: getFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .file(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFileIdMutationKey() {
  return ['file', '/file/{id}', 'DELETE'] as const
}

export function getDeleteFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.file>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.file>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.file>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.file>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.file>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFileIdMutationKey() {
  return ['file', '/file/{id}', 'PATCH'] as const
}

export function getPatchFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.file>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.file>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.file>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.file>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.file>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2KnowledgeBaseQueryKey(
  options?: Parameters<(typeof client.v2)['knowledge-base']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/knowledge-base', keyArgs] as const
}

export function getV2KnowledgeBaseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['knowledge-base']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KnowledgeBaseQueryKey>
  >({
    queryKey: getV2KnowledgeBaseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['knowledge-base'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KnowledgeBase<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KnowledgeBaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['knowledge-base']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2KnowledgeBaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2KnowledgeBase<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KnowledgeBaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['knowledge-base']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2KnowledgeBaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2KnowledgeBaseMutationKey() {
  return ['v2', '/v2/knowledge-base', 'POST'] as const
}

export function getPostV2KnowledgeBaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['knowledge-base']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['knowledge-base']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['knowledge-base']['post']>[0]
      options?: Parameters<(typeof client.v2)['knowledge-base']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2KnowledgeBaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['knowledge-base'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2KnowledgeBase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['knowledge-base']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['knowledge-base']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['knowledge-base']['post']>[0]
          options?: Parameters<(typeof client.v2)['knowledge-base']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2KnowledgeBaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2KnowledgeBaseIdFileQueryKey(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
) {
  return ['v2', '/v2/knowledge-base/{id}/file', params] as const
}

export function getV2KnowledgeBaseIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KnowledgeBaseIdFileQueryKey>
  >({
    queryKey: getV2KnowledgeBaseIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['knowledge-base'](params).file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KnowledgeBaseIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KnowledgeBaseIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2KnowledgeBaseIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2KnowledgeBaseIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KnowledgeBaseIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2KnowledgeBaseIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2KnowledgeBaseIdFileMutationKey() {
  return ['v2', '/v2/knowledge-base/{id}/file', 'POST'] as const
}

export function getPostV2KnowledgeBaseIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['knowledge-base']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2KnowledgeBaseIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['knowledge-base'](params).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2KnowledgeBaseIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2KnowledgeBaseIdFileMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2KnowledgeBaseIdFileFileIdMutationKey() {
  return ['v2', '/v2/knowledge-base/{id}/file/{fileId}', 'DELETE'] as const
}

export function getDeleteV2KnowledgeBaseIdFileFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2KnowledgeBaseIdFileFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['knowledge-base'](params)
        .file(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2KnowledgeBaseIdFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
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
  const mutationDefaults = getDeleteV2KnowledgeBaseIdFileFileIdMutationOptions<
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

export function getPostV2KnowledgeBaseIdFileFileIdRetryMutationKey() {
  return ['v2', '/v2/knowledge-base/{id}/file/{fileId}/retry', 'POST'] as const
}

export function getPostV2KnowledgeBaseIdFileFileIdRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2KnowledgeBaseIdFileFileIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['knowledge-base'](params)
        .file(params2)
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2KnowledgeBaseIdFileFileIdRetry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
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
  const mutationDefaults = getPostV2KnowledgeBaseIdFileFileIdRetryMutationOptions<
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

export function getV2KnowledgeBaseIdQueryKey(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
) {
  return ['v2', '/v2/knowledge-base/{id}', params] as const
}

export function getV2KnowledgeBaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KnowledgeBaseIdQueryKey>
  >({
    queryKey: getV2KnowledgeBaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['knowledge-base'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KnowledgeBaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KnowledgeBaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2KnowledgeBaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2KnowledgeBaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KnowledgeBaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2KnowledgeBaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2KnowledgeBaseIdMutationKey() {
  return ['v2', '/v2/knowledge-base/{id}', 'DELETE'] as const
}

export function getDeleteV2KnowledgeBaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['knowledge-base']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2KnowledgeBaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['knowledge-base'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2KnowledgeBaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2KnowledgeBaseIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2KnowledgeBaseIdMutationKey() {
  return ['v2', '/v2/knowledge-base/{id}', 'PATCH'] as const
}

export function getPatchV2KnowledgeBaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['knowledge-base']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2KnowledgeBaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['knowledge-base'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2KnowledgeBaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2KnowledgeBaseIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStructuredOutputQueryKey(
  options?: Parameters<(typeof client)['structured-output']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structured-output', '/structured-output', keyArgs] as const
}

export function getStructuredOutputQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['structured-output']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['structured-output']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStructuredOutputQueryKey>
  >({
    queryKey: getStructuredOutputQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['structured-output'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStructuredOutput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['structured-output']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStructuredOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['structured-output']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStructuredOutputQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStructuredOutput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['structured-output']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStructuredOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['structured-output']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStructuredOutputQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStructuredOutputMutationKey() {
  return ['structured-output', '/structured-output', 'POST'] as const
}

export function getPostStructuredOutputMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['structured-output']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['structured-output']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['structured-output']['post']>[0]
      options?: Parameters<(typeof client)['structured-output']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStructuredOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['structured-output'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStructuredOutput<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['structured-output']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['structured-output']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['structured-output']['post']>[0]
          options?: Parameters<(typeof client)['structured-output']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStructuredOutputMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStructuredOutputIdQueryKey(
  params: Parameters<(typeof client)['structured-output']>[0],
) {
  return ['structured-output', '/structured-output/{id}', params] as const
}

export function getStructuredOutputIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: Parameters<ReturnType<(typeof client)['structured-output']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStructuredOutputIdQueryKey>
  >({
    queryKey: getStructuredOutputIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['structured-output'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStructuredOutputId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStructuredOutputIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['structured-output']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStructuredOutputIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStructuredOutputId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStructuredOutputIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['structured-output']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStructuredOutputIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteStructuredOutputIdMutationKey() {
  return ['structured-output', '/structured-output/{id}', 'DELETE'] as const
}

export function getDeleteStructuredOutputIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['structured-output']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStructuredOutputIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['structured-output'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStructuredOutputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStructuredOutputIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchStructuredOutputIdMutationKey() {
  return ['structured-output', '/structured-output/{id}', 'PATCH'] as const
}

export function getPatchStructuredOutputIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['structured-output']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStructuredOutputIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['structured-output'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStructuredOutputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStructuredOutputIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostStructuredOutputRunMutationKey() {
  return ['structured-output', '/structured-output/run', 'POST'] as const
}

export function getPostStructuredOutputRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['structured-output']['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['structured-output']['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['structured-output']['run']['post']>[0]
      options?: Parameters<(typeof client)['structured-output']['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStructuredOutputRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['structured-output'].run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStructuredOutputRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['structured-output']['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['structured-output']['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['structured-output']['run']['post']>[0]
          options?: Parameters<(typeof client)['structured-output']['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStructuredOutputRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalSimulationPersonalityQueryKey(
  options?: Parameters<typeof client.eval.simulation.personality.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/personality', keyArgs] as const
}

export function getEvalSimulationPersonalityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eval.simulation.personality.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationPersonalityQueryKey>
  >({
    queryKey: getEvalSimulationPersonalityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation.personality.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationPersonality<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationPersonalityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.personality.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalSimulationPersonalityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalSimulationPersonality<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationPersonalityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.personality.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalSimulationPersonalityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEvalSimulationPersonalityMutationKey() {
  return ['eval', '/eval/simulation/personality', 'POST'] as const
}

export function getPostEvalSimulationPersonalityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.personality.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eval.simulation.personality.post>[0]
      options?: Parameters<typeof client.eval.simulation.personality.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationPersonalityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.personality.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationPersonality<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.personality.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eval.simulation.personality.post>[0]
          options?: Parameters<typeof client.eval.simulation.personality.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalSimulationPersonalityMutationOptions<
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

export function getEvalSimulationPersonalityIdQueryKey(
  params: Parameters<typeof client.eval.simulation.personality>[0],
) {
  return ['eval', '/eval/simulation/personality/{id}', params] as const
}

export function getEvalSimulationPersonalityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationPersonalityIdQueryKey>
  >({
    queryKey: getEvalSimulationPersonalityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation
        .personality(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationPersonalityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationPersonalityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvalSimulationPersonalityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvalSimulationPersonalityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationPersonalityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvalSimulationPersonalityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEvalSimulationPersonalityIdMutationKey() {
  return ['eval', '/eval/simulation/personality/{id}', 'DELETE'] as const
}

export function getDeleteEvalSimulationPersonalityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.personality>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvalSimulationPersonalityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.personality(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvalSimulationPersonalityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEvalSimulationPersonalityIdMutationOptions<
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

export function getPatchEvalSimulationPersonalityIdMutationKey() {
  return ['eval', '/eval/simulation/personality/{id}', 'PATCH'] as const
}

export function getPatchEvalSimulationPersonalityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.personality>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalSimulationPersonalityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.personality(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalSimulationPersonalityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEvalSimulationPersonalityIdMutationOptions<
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

export function getEvalSimulationScenarioQueryKey(
  options?: Parameters<typeof client.eval.simulation.scenario.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/scenario', keyArgs] as const
}

export function getEvalSimulationScenarioQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>['error'], null>,
>(options?: Parameters<typeof client.eval.simulation.scenario.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationScenarioQueryKey>
  >({
    queryKey: getEvalSimulationScenarioQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation.scenario.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationScenario<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationScenarioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.scenario.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalSimulationScenarioQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalSimulationScenario<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationScenarioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.scenario.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalSimulationScenarioQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEvalSimulationScenarioMutationKey() {
  return ['eval', '/eval/simulation/scenario', 'POST'] as const
}

export function getPostEvalSimulationScenarioMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.scenario.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eval.simulation.scenario.post>[0]
      options?: Parameters<typeof client.eval.simulation.scenario.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationScenarioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.scenario.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationScenario<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.scenario.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eval.simulation.scenario.post>[0]
          options?: Parameters<typeof client.eval.simulation.scenario.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalSimulationScenarioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalSimulationScenarioIdQueryKey(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
) {
  return ['eval', '/eval/simulation/scenario/{id}', params] as const
}

export function getEvalSimulationScenarioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationScenarioIdQueryKey>
  >({
    queryKey: getEvalSimulationScenarioIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation
        .scenario(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationScenarioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationScenarioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvalSimulationScenarioIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvalSimulationScenarioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationScenarioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvalSimulationScenarioIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEvalSimulationScenarioIdMutationKey() {
  return ['eval', '/eval/simulation/scenario/{id}', 'DELETE'] as const
}

export function getDeleteEvalSimulationScenarioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.scenario>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvalSimulationScenarioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.scenario(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvalSimulationScenarioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEvalSimulationScenarioIdMutationOptions<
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

export function getPatchEvalSimulationScenarioIdMutationKey() {
  return ['eval', '/eval/simulation/scenario/{id}', 'PATCH'] as const
}

export function getPatchEvalSimulationScenarioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.scenario>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalSimulationScenarioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.scenario(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalSimulationScenarioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEvalSimulationScenarioIdMutationOptions<TError, TOnMutateResult>(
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

export function getEvalSimulationRunQueryKey(
  options?: Parameters<typeof client.eval.simulation.run.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/run', keyArgs] as const
}

export function getEvalSimulationRunQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.run.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.get>>['error'], null>,
>(options?: Parameters<typeof client.eval.simulation.run.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.run.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationRunQueryKey>
  >({
    queryKey: getEvalSimulationRunQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation.run.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationRun<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.run.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.run.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.run.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalSimulationRunQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalSimulationRun<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.run.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.run.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.run.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalSimulationRunQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEvalSimulationRunMutationKey() {
  return ['eval', '/eval/simulation/run', 'POST'] as const
}

export function getPostEvalSimulationRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.run.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eval.simulation.run.post>[0]
      options?: Parameters<typeof client.eval.simulation.run.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.run.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eval.simulation.run.post>[0]
          options?: Parameters<typeof client.eval.simulation.run.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalSimulationRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalSimulationRunIdQueryKey(
  params: Parameters<typeof client.eval.simulation.run>[0],
) {
  return ['eval', '/eval/simulation/run/{id}', params] as const
}

export function getEvalSimulationRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation.run>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationRunIdQueryKey>
  >({
    queryKey: getEvalSimulationRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation
        .run(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvalSimulationRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvalSimulationRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvalSimulationRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchEvalSimulationRunIdMutationKey() {
  return ['eval', '/eval/simulation/run/{id}', 'PATCH'] as const
}

export function getPatchEvalSimulationRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.run>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalSimulationRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.run(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalSimulationRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEvalSimulationRunIdMutationOptions<TError, TOnMutateResult>(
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

export function getEvalSimulationRunIdItemQueryKey(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation.run>['item']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/run/{id}/item', params, keyArgs] as const
}

export function getEvalSimulationRunIdItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation.run>['item']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationRunIdItemQueryKey>
  >({
    queryKey: getEvalSimulationRunIdItemQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation
        .run(params)
        .item.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationRunIdItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunIdItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['item']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvalSimulationRunIdItemQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvalSimulationRunIdItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunIdItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['item']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvalSimulationRunIdItemQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEvalSimulationRunIdItemItemIdQueryKey(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
) {
  return ['eval', '/eval/simulation/run/{id}/item/{itemId}', params, params2] as const
}

export function getEvalSimulationRunIdItemItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationRunIdItemItemIdQueryKey>
  >({
    queryKey: getEvalSimulationRunIdItemItemIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation
        .run(params)
        .item(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationRunIdItemItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunIdItemItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvalSimulationRunIdItemItemIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvalSimulationRunIdItemItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationRunIdItemItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvalSimulationRunIdItemItemIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchEvalSimulationRunIdItemItemIdMutationKey() {
  return ['eval', '/eval/simulation/run/{id}/item/{itemId}', 'PATCH'] as const
}

export function getPatchEvalSimulationRunIdItemItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalSimulationRunIdItemItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation
        .run(params)
        .item(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalSimulationRunIdItemItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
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
  const mutationDefaults = getPatchEvalSimulationRunIdItemItemIdMutationOptions<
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

export function getPostEvalSimulationRunIdItemItemIdGenerateMutationKey() {
  return ['eval', '/eval/simulation/run/{id}/item/{itemId}/generate', 'POST'] as const
}

export function getPostEvalSimulationRunIdItemItemIdGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationRunIdItemItemIdGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation
        .run(params)
        .item(params2)
        .generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationRunIdItemItemIdGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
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
  const mutationDefaults = getPostEvalSimulationRunIdItemItemIdGenerateMutationOptions<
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

export function getEvalSimulationSuiteQueryKey(
  options?: Parameters<typeof client.eval.simulation.suite.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/suite', keyArgs] as const
}

export function getEvalSimulationSuiteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.suite.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>['error'], null>,
>(options?: Parameters<typeof client.eval.simulation.suite.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationSuiteQueryKey>
  >({
    queryKey: getEvalSimulationSuiteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation.suite.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationSuite<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.suite.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.suite.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationSuiteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.suite.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalSimulationSuiteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalSimulationSuite<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.suite.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.suite.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationSuiteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.suite.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalSimulationSuiteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEvalSimulationSuiteMutationKey() {
  return ['eval', '/eval/simulation/suite', 'POST'] as const
}

export function getPostEvalSimulationSuiteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.suite.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eval.simulation.suite.post>[0]
      options?: Parameters<typeof client.eval.simulation.suite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationSuiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.suite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationSuite<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.suite.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eval.simulation.suite.post>[0]
          options?: Parameters<typeof client.eval.simulation.suite.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalSimulationSuiteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEvalSimulationSuiteIdDuplicateMutationKey() {
  return ['eval', '/eval/simulation/suite/{id}/duplicate', 'POST'] as const
}

export function getPostEvalSimulationSuiteIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.suite>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationSuiteIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation
        .suite(params)
        .duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationSuiteIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']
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
  const mutationDefaults = getPostEvalSimulationSuiteIdDuplicateMutationOptions<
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

export function getEvalSimulationSuiteIdQueryKey(
  params: Parameters<typeof client.eval.simulation.suite>[0],
) {
  return ['eval', '/eval/simulation/suite/{id}', params] as const
}

export function getEvalSimulationSuiteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationSuiteIdQueryKey>
  >({
    queryKey: getEvalSimulationSuiteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation
        .suite(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationSuiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationSuiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvalSimulationSuiteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvalSimulationSuiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationSuiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvalSimulationSuiteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEvalSimulationSuiteIdMutationKey() {
  return ['eval', '/eval/simulation/suite/{id}', 'DELETE'] as const
}

export function getDeleteEvalSimulationSuiteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.suite>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvalSimulationSuiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.suite(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvalSimulationSuiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEvalSimulationSuiteIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchEvalSimulationSuiteIdMutationKey() {
  return ['eval', '/eval/simulation/suite/{id}', 'PATCH'] as const
}

export function getPatchEvalSimulationSuiteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.suite>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalSimulationSuiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.suite(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalSimulationSuiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEvalSimulationSuiteIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostEvalSimulationOnboardingRequirementsMutationKey() {
  return ['eval', '/eval/simulation/onboarding/requirements', 'POST'] as const
}

export function getPostEvalSimulationOnboardingRequirementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.onboarding.requirements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.onboarding.requirements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[0]
      options?: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationOnboardingRequirementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.onboarding.requirements.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationOnboardingRequirements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.onboarding.requirements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.onboarding.requirements.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[0]
          options?: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalSimulationOnboardingRequirementsMutationOptions<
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

export function getPostEvalSimulationOnboardingSuiteMutationKey() {
  return ['eval', '/eval/simulation/onboarding/suite', 'POST'] as const
}

export function getPostEvalSimulationOnboardingSuiteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.onboarding.suite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.onboarding.suite.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eval.simulation.onboarding.suite.post>[0]
      options?: Parameters<typeof client.eval.simulation.onboarding.suite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationOnboardingSuiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.onboarding.suite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulationOnboardingSuite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.onboarding.suite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.onboarding.suite.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eval.simulation.onboarding.suite.post>[0]
          options?: Parameters<typeof client.eval.simulation.onboarding.suite.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalSimulationOnboardingSuiteMutationOptions<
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

export function getPatchEvalSimulationOnboardingSuiteSuiteIdMutationKey() {
  return ['eval', '/eval/simulation/onboarding/suite/{suiteId}', 'PATCH'] as const
}

export function getPatchEvalSimulationOnboardingSuiteSuiteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation.onboarding.suite>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalSimulationOnboardingSuiteSuiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.onboarding
        .suite(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalSimulationOnboardingSuiteSuiteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation.onboarding.suite>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']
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
  const mutationDefaults = getPatchEvalSimulationOnboardingSuiteSuiteIdMutationOptions<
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

export function getEvalSimulationQueryKey(
  options?: Parameters<typeof client.eval.simulation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation', keyArgs] as const
}

export function getEvalSimulationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.get>>['error'], null>,
>(options?: Parameters<typeof client.eval.simulation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationQueryKey>
  >({
    queryKey: getEvalSimulationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulation<
  TData = Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalSimulationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalSimulation<
  TData = Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalSimulationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEvalSimulationMutationKey() {
  return ['eval', '/eval/simulation', 'POST'] as const
}

export function getPostEvalSimulationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eval.simulation.post>[0]
      options?: Parameters<typeof client.eval.simulation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalSimulationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalSimulation<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.eval.simulation.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.eval.simulation.post>[0]
          options?: Parameters<typeof client.eval.simulation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalSimulationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalSimulationConcurrencyQueryKey() {
  return ['eval', '/eval/simulation/concurrency'] as const
}

export function getEvalSimulationConcurrencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eval.simulation.concurrency.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationConcurrencyQueryKey>
  >({
    queryKey: getEvalSimulationConcurrencyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.simulation.concurrency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationConcurrency<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationConcurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.concurrency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalSimulationConcurrencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalSimulationConcurrency<
  TData = Extract<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationConcurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.simulation.concurrency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalSimulationConcurrencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEvalSimulationIdQueryKey(params: Parameters<typeof client.eval.simulation>[0]) {
  return ['eval', '/eval/simulation/{id}', params] as const
}

export function getEvalSimulationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalSimulationIdQueryKey>
  >({
    queryKey: getEvalSimulationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval
        .simulation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalSimulationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalSimulationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalSimulationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalSimulationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.simulation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalSimulationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteEvalSimulationIdMutationKey() {
  return ['eval', '/eval/simulation/{id}', 'DELETE'] as const
}

export function getDeleteEvalSimulationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvalSimulationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvalSimulationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEvalSimulationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEvalSimulationIdMutationKey() {
  return ['eval', '/eval/simulation/{id}', 'PATCH'] as const
}

export function getPatchEvalSimulationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.simulation>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalSimulationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.simulation(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalSimulationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEvalSimulationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportingInsightQueryKey(
  options?: Parameters<typeof client.reporting.insight.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reporting', '/reporting/insight', keyArgs] as const
}

export function getReportingInsightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.reporting.insight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.get>>['error'], null>,
>(options?: Parameters<typeof client.reporting.insight.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reporting.insight.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportingInsightQueryKey>
  >({
    queryKey: getReportingInsightQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reporting.insight.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportingInsight<
  TData = Extract<
    Awaited<ReturnType<typeof client.reporting.insight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reporting.insight.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportingInsightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reporting.insight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportingInsightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportingInsight<
  TData = Extract<
    Awaited<ReturnType<typeof client.reporting.insight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reporting.insight.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportingInsightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reporting.insight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportingInsightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReportingInsightMutationKey() {
  return ['reporting', '/reporting/insight', 'POST'] as const
}

export function getPostReportingInsightMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reporting.insight.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.insight.post>[0]
      options?: Parameters<typeof client.reporting.insight.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingInsightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.insight.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingInsight<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reporting.insight.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reporting.insight.post>[0]
          options?: Parameters<typeof client.reporting.insight.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportingInsightMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportingInsightIdQueryKey(
  params: Parameters<typeof client.reporting.insight>[0],
) {
  return ['reporting', '/reporting/insight/{id}', params] as const
}

export function getReportingInsightIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: Parameters<ReturnType<typeof client.reporting.insight>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportingInsightIdQueryKey>
  >({
    queryKey: getReportingInsightIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reporting
        .insight(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportingInsightId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingInsightIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reporting.insight>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportingInsightIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportingInsightId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingInsightIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reporting.insight>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportingInsightIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteReportingInsightIdMutationKey() {
  return ['reporting', '/reporting/insight/{id}', 'DELETE'] as const
}

export function getDeleteReportingInsightIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reporting.insight>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportingInsightIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.insight(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportingInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportingInsightIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchReportingInsightIdMutationKey() {
  return ['reporting', '/reporting/insight/{id}', 'PATCH'] as const
}

export function getPatchReportingInsightIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reporting.insight>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchReportingInsightIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.insight(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReportingInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchReportingInsightIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostReportingInsightIdRunMutationKey() {
  return ['reporting', '/reporting/insight/{id}/run', 'POST'] as const
}

export function getPostReportingInsightIdRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reporting.insight>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingInsightIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.insight(params).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingInsightIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[0]
          options?: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportingInsightIdRunMutationOptions<TError, TOnMutateResult>(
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

export function getPostReportingInsightPreviewMutationKey() {
  return ['reporting', '/reporting/insight/preview', 'POST'] as const
}

export function getPostReportingInsightPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.insight.preview.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reporting.insight.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.insight.preview.post>[0]
      options?: Parameters<typeof client.reporting.insight.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingInsightPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.insight.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingInsightPreview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.insight.preview.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.reporting.insight.preview.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.reporting.insight.preview.post>[0]
          options?: Parameters<typeof client.reporting.insight.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportingInsightPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportingBoardQueryKey(
  options?: Parameters<typeof client.reporting.board.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reporting', '/reporting/board', keyArgs] as const
}

export function getReportingBoardQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.get>>['error'], null>,
>(options?: Parameters<typeof client.reporting.board.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportingBoardQueryKey>
  >({
    queryKey: getReportingBoardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reporting.board.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportingBoard<
  TData = Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportingBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reporting.board.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportingBoardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportingBoard<
  TData = Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportingBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reporting.board.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportingBoardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReportingBoardMutationKey() {
  return ['reporting', '/reporting/board', 'POST'] as const
}

export function getPostReportingBoardMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reporting.board.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.board.post>[0]
      options?: Parameters<typeof client.reporting.board.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingBoardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.board.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingBoard<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reporting.board.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reporting.board.post>[0]
          options?: Parameters<typeof client.reporting.board.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportingBoardMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportingBoardDefaultMetricsOverviewQueryKey() {
  return ['reporting', '/reporting/board/default/metrics-overview'] as const
}

export function getReportingBoardDefaultMetricsOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.reporting.board.default)['metrics-overview']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportingBoardDefaultMetricsOverviewQueryKey>
  >({
    queryKey: getReportingBoardDefaultMetricsOverviewQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reporting.board.default['metrics-overview'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportingBoardDefaultMetricsOverview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingBoardDefaultMetricsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.reporting.board.default)['metrics-overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportingBoardDefaultMetricsOverviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportingBoardDefaultMetricsOverview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingBoardDefaultMetricsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.reporting.board.default)['metrics-overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportingBoardDefaultMetricsOverviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportingBoardIdQueryKey(params: Parameters<typeof client.reporting.board>[0]) {
  return ['reporting', '/reporting/board/{id}', params] as const
}

export function getReportingBoardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: Parameters<ReturnType<typeof client.reporting.board>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportingBoardIdQueryKey>
  >({
    queryKey: getReportingBoardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reporting
        .board(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportingBoardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingBoardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reporting.board>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportingBoardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportingBoardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingBoardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reporting.board>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportingBoardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteReportingBoardIdMutationKey() {
  return ['reporting', '/reporting/board/{id}', 'DELETE'] as const
}

export function getDeleteReportingBoardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reporting.board>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reporting.board>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportingBoardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.board(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportingBoardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.board>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportingBoardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchReportingBoardIdMutationKey() {
  return ['reporting', '/reporting/board/{id}', 'PATCH'] as const
}

export function getPatchReportingBoardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reporting.board>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reporting.board>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reporting.board>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.reporting.board>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchReportingBoardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.board(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReportingBoardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reporting.board>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.reporting.board>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.reporting.board>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchReportingBoardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalQueryKey(options?: Parameters<typeof client.eval.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval', keyArgs] as const
}

export function getEvalQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.get>>['error'], null>,
>(options?: Parameters<typeof client.eval.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEvalQueryKey>
  >({
    queryKey: getEvalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEval<
  TData = Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEval<
  TData = Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEvalMutationKey() {
  return ['eval', '/eval', 'POST'] as const
}

export function getPostEvalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eval.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eval.post>[0]
      options?: Parameters<typeof client.eval.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEval<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.eval.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.eval.post>[0]
          options?: Parameters<typeof client.eval.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalIdQueryKey(params: Parameters<typeof client.eval>[0]) {
  return ['eval', '/eval/{id}', params] as const
}

export function getEvalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval>[0],
  options?: Parameters<ReturnType<typeof client.eval>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEvalIdQueryKey>
  >({
    queryKey: getEvalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .eval(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteEvalIdMutationKey() {
  return ['eval', '/eval/{id}', 'DELETE'] as const
}

export function getDeleteEvalIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.eval>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eval>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.eval>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEvalIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEvalIdMutationKey() {
  return ['eval', '/eval/{id}', 'PATCH'] as const
}

export function getPatchEvalIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.eval>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eval>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eval>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eval>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.eval>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEvalIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalRunIdQueryKey(params: Parameters<typeof client.eval.run>[0]) {
  return ['eval', '/eval/run/{id}', params] as const
}

export function getEvalRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval.run>[0],
  options?: Parameters<ReturnType<typeof client.eval.run>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvalRunIdQueryKey>
  >({
    queryKey: getEvalRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval
        .run(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvalRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval.run>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.run>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval.run>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvalRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eval.run>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteEvalRunIdMutationKey() {
  return ['eval', '/eval/run/{id}', 'DELETE'] as const
}

export function getDeleteEvalRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.run>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eval.run>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eval.run>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eval.run>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eval.run>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvalRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.run(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvalRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.run>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eval.run>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eval.run>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eval.run>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.eval.run>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEvalRunIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEvalRunQueryKey(options?: Parameters<typeof client.eval.run.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/run', keyArgs] as const
}

export function getEvalRunQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.get>>['error'], null>,
>(options?: Parameters<typeof client.eval.run.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEvalRunQueryKey>
  >({
    queryKey: getEvalRunQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eval.run.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvalRun<
  TData = Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvalRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.run.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvalRunQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvalRun<
  TData = Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvalRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eval.run.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvalRunQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEvalRunMutationKey() {
  return ['eval', '/eval/run', 'POST'] as const
}

export function getPostEvalRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eval.run.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eval.run.post>[0]
      options?: Parameters<typeof client.eval.run.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvalRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eval.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvalRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.eval.run.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.eval.run.post>[0]
          options?: Parameters<typeof client.eval.run.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvalRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getObservabilityScorecardIdQueryKey(
  params: Parameters<typeof client.observability.scorecard>[0],
) {
  return ['observability', '/observability/scorecard/{id}', params] as const
}

export function getObservabilityScorecardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: Parameters<ReturnType<typeof client.observability.scorecard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObservabilityScorecardIdQueryKey>
  >({
    queryKey: getObservabilityScorecardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.observability
        .scorecard(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useObservabilityScorecardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObservabilityScorecardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.observability.scorecard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getObservabilityScorecardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseObservabilityScorecardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObservabilityScorecardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.observability.scorecard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getObservabilityScorecardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteObservabilityScorecardIdMutationKey() {
  return ['observability', '/observability/scorecard/{id}', 'DELETE'] as const
}

export function getDeleteObservabilityScorecardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.observability.scorecard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteObservabilityScorecardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.observability.scorecard(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteObservabilityScorecardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteObservabilityScorecardIdMutationOptions<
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

export function getPatchObservabilityScorecardIdMutationKey() {
  return ['observability', '/observability/scorecard/{id}', 'PATCH'] as const
}

export function getPatchObservabilityScorecardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.observability.scorecard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchObservabilityScorecardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.observability.scorecard(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchObservabilityScorecardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchObservabilityScorecardIdMutationOptions<TError, TOnMutateResult>(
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

export function getObservabilityScorecardQueryKey(
  options?: Parameters<typeof client.observability.scorecard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['observability', '/observability/scorecard', keyArgs] as const
}

export function getObservabilityScorecardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.observability.scorecard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.get>>['error'], null>,
>(options?: Parameters<typeof client.observability.scorecard.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.observability.scorecard.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObservabilityScorecardQueryKey>
  >({
    queryKey: getObservabilityScorecardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.observability.scorecard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useObservabilityScorecard<
  TData = Extract<
    Awaited<ReturnType<typeof client.observability.scorecard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.observability.scorecard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObservabilityScorecardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.observability.scorecard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getObservabilityScorecardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseObservabilityScorecard<
  TData = Extract<
    Awaited<ReturnType<typeof client.observability.scorecard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.observability.scorecard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObservabilityScorecardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.observability.scorecard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getObservabilityScorecardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostObservabilityScorecardMutationKey() {
  return ['observability', '/observability/scorecard', 'POST'] as const
}

export function getPostObservabilityScorecardMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.observability.scorecard.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.observability.scorecard.post>[0]
      options?: Parameters<typeof client.observability.scorecard.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObservabilityScorecardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.observability.scorecard.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObservabilityScorecard<
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.observability.scorecard.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.observability.scorecard.post>[0]
          options?: Parameters<typeof client.observability.scorecard.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostObservabilityScorecardMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProviderProviderResourceNameQueryKey(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.provider>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['provider', '/provider/{provider}/{resourceName}', params, params2, keyArgs] as const
}

export function getProviderProviderResourceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.provider>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProviderProviderResourceNameQueryKey>
  >({
    queryKey: getProviderProviderResourceNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .provider(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProviderProviderResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderProviderResourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.provider>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProviderProviderResourceNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProviderProviderResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderProviderResourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.provider>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProviderProviderResourceNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProviderProviderResourceNameMutationKey() {
  return ['provider', '/provider/{provider}/{resourceName}', 'POST'] as const
}

export function getPostProviderProviderResourceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProviderProviderResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.provider(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProviderProviderResourceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProviderProviderResourceNameMutationOptions<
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

export function getProviderProviderResourceNameIdQueryKey(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
) {
  return ['provider', '/provider/{provider}/{resourceName}/{id}', params, params2, params3] as const
}

export function getProviderProviderResourceNameIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProviderProviderResourceNameIdQueryKey>
  >({
    queryKey: getProviderProviderResourceNameIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .provider(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProviderProviderResourceNameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderProviderResourceNameIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProviderProviderResourceNameIdQueryOptions<TData, TError>(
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

export function useSuspenseProviderProviderResourceNameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderProviderResourceNameIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProviderProviderResourceNameIdQueryOptions<TData, TError>(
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

export function getDeleteProviderProviderResourceNameIdMutationKey() {
  return ['provider', '/provider/{provider}/{resourceName}/{id}', 'DELETE'] as const
}

export function getDeleteProviderProviderResourceNameIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProviderProviderResourceNameIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.provider(params)(params2)(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProviderProviderResourceNameId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']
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
  const mutationDefaults = getDeleteProviderProviderResourceNameIdMutationOptions<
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

export function getPatchProviderProviderResourceNameIdMutationKey() {
  return ['provider', '/provider/{provider}/{resourceName}/{id}', 'PATCH'] as const
}

export function getPatchProviderProviderResourceNameIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProviderProviderResourceNameIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.provider(params)(params2)(params3).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProviderProviderResourceNameId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']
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
  const mutationDefaults = getPatchProviderProviderResourceNameIdMutationOptions<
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

export function getPostAnalyticsMutationKey() {
  return ['analytics', '/analytics', 'POST'] as const
}

export function getPostAnalyticsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.post>[0]
      options?: Parameters<typeof client.analytics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.analytics.post>[0]
          options?: Parameters<typeof client.analytics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalyticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
