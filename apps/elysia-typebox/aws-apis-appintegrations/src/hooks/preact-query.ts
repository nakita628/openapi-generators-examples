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

export function getDataIntegrationsKey() {
  return ['dataIntegrations'] as const
}

export function getEventIntegrationsKey() {
  return ['eventIntegrations'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getDataIntegrationsQueryKey(
  options?: Parameters<typeof client.dataIntegrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataIntegrations', '/dataIntegrations', keyArgs] as const
}

export function getDataIntegrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dataIntegrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataIntegrations.get>>['error'], null>,
>(options?: Parameters<typeof client.dataIntegrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataIntegrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataIntegrationsQueryKey>
  >({
    queryKey: getDataIntegrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataIntegrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.dataIntegrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataIntegrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataIntegrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataIntegrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.dataIntegrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataIntegrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataIntegrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataIntegrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDataIntegrationsMutationKey() {
  return ['dataIntegrations', '/dataIntegrations', 'POST'] as const
}

export function getPostDataIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataIntegrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataIntegrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dataIntegrations.post>[0]
      options?: Parameters<typeof client.dataIntegrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataIntegrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.dataIntegrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dataIntegrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dataIntegrations.post>[0]
          options?: Parameters<typeof client.dataIntegrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDataIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventIntegrationsQueryKey(
  options?: Parameters<typeof client.eventIntegrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventIntegrations', '/eventIntegrations', keyArgs] as const
}

export function getEventIntegrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventIntegrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventIntegrations.get>>['error'], null>,
>(options?: Parameters<typeof client.eventIntegrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eventIntegrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventIntegrationsQueryKey>
  >({
    queryKey: getEventIntegrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventIntegrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventIntegrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventIntegrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventIntegrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eventIntegrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventIntegrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventIntegrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventIntegrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventIntegrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eventIntegrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventIntegrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventIntegrationsMutationKey() {
  return ['eventIntegrations', '/eventIntegrations', 'POST'] as const
}

export function getPostEventIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventIntegrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventIntegrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eventIntegrations.post>[0]
      options?: Parameters<typeof client.eventIntegrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventIntegrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.eventIntegrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.eventIntegrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.eventIntegrations.post>[0]
          options?: Parameters<typeof client.eventIntegrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataIntegrationsIdentifierQueryKey(
  params: Parameters<typeof client.dataIntegrations>[0],
) {
  return ['dataIntegrations', '/dataIntegrations/{Identifier}', params] as const
}

export function getDataIntegrationsIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: Parameters<ReturnType<typeof client.dataIntegrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataIntegrationsIdentifierQueryKey>
  >({
    queryKey: getDataIntegrationsIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dataIntegrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataIntegrationsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIntegrationsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataIntegrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataIntegrationsIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataIntegrationsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIntegrationsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataIntegrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataIntegrationsIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDataIntegrationsIdentifierMutationKey() {
  return ['dataIntegrations', '/dataIntegrations/{Identifier}', 'DELETE'] as const
}

export function getDeleteDataIntegrationsIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dataIntegrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dataIntegrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dataIntegrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataIntegrationsIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataIntegrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataIntegrationsIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dataIntegrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dataIntegrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDataIntegrationsIdentifierMutationOptions<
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

export function getPatchDataIntegrationsIdentifierMutationKey() {
  return ['dataIntegrations', '/dataIntegrations/{Identifier}', 'PATCH'] as const
}

export function getPatchDataIntegrationsIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dataIntegrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dataIntegrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dataIntegrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDataIntegrationsIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataIntegrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDataIntegrationsIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dataIntegrations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dataIntegrations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDataIntegrationsIdentifierMutationOptions<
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

export function getEventIntegrationsNameQueryKey(
  params: Parameters<typeof client.eventIntegrations>[0],
) {
  return ['eventIntegrations', '/eventIntegrations/{Name}', params] as const
}

export function getEventIntegrationsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: Parameters<ReturnType<typeof client.eventIntegrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventIntegrationsNameQueryKey>
  >({
    queryKey: getEventIntegrationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .eventIntegrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventIntegrationsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventIntegrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventIntegrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventIntegrationsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventIntegrationsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventIntegrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventIntegrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventIntegrationsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEventIntegrationsNameMutationKey() {
  return ['eventIntegrations', '/eventIntegrations/{Name}', 'DELETE'] as const
}

export function getDeleteEventIntegrationsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventIntegrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eventIntegrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eventIntegrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventIntegrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventIntegrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventIntegrationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eventIntegrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.eventIntegrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventIntegrationsNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchEventIntegrationsNameMutationKey() {
  return ['eventIntegrations', '/eventIntegrations/{Name}', 'PATCH'] as const
}

export function getPatchEventIntegrationsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventIntegrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eventIntegrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.eventIntegrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventIntegrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventIntegrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventIntegrationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eventIntegrations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.eventIntegrations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEventIntegrationsNameMutationOptions<TError, TOnMutateResult>(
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

export function getDataIntegrationsIdentifierAssociationsQueryKey(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: Parameters<ReturnType<typeof client.dataIntegrations>['associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dataIntegrations',
    '/dataIntegrations/{Identifier}/associations',
    params,
    keyArgs,
  ] as const
}

export function getDataIntegrationsIdentifierAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: Parameters<ReturnType<typeof client.dataIntegrations>['associations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataIntegrationsIdentifierAssociationsQueryKey>
  >({
    queryKey: getDataIntegrationsIdentifierAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dataIntegrations(params)
        .associations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataIntegrationsIdentifierAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIntegrationsIdentifierAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataIntegrations>['associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataIntegrationsIdentifierAssociationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataIntegrationsIdentifierAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataIntegrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataIntegrations>['associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIntegrationsIdentifierAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataIntegrations>['associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataIntegrationsIdentifierAssociationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventIntegrationsNameAssociationsQueryKey(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: Parameters<ReturnType<typeof client.eventIntegrations>['associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventIntegrations', '/eventIntegrations/{Name}/associations', params, keyArgs] as const
}

export function getEventIntegrationsNameAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: Parameters<ReturnType<typeof client.eventIntegrations>['associations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventIntegrationsNameAssociationsQueryKey>
  >({
    queryKey: getEventIntegrationsNameAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .eventIntegrations(params)
        .associations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventIntegrationsNameAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventIntegrationsNameAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventIntegrations>['associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventIntegrationsNameAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventIntegrationsNameAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventIntegrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventIntegrations>['associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventIntegrationsNameAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventIntegrations>['associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventIntegrationsNameAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
