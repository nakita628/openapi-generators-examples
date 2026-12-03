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

export function getProviderKey() {
  return ['provider'] as const
}

export function getApiApplicationIndexQueryKey() {
  return ['api', '/api/application/'] as const
}

export function getApiApplicationIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(options?: Parameters<typeof client.api.application.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiApplicationIndexQueryKey>
  >({
    queryKey: getApiApplicationIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.application.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiApplicationIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiApplicationIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiApplicationIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiApplicationIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiApplicationIndexMutationKey() {
  return ['api', '/api/application/', 'POST'] as const
}

export function getPostApiApplicationIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.application.post>[0]
      options?: Parameters<typeof client.api.application.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.application.post>[0]
          options?: Parameters<typeof client.api.application.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApplicationIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiApplicationDeployMutationKey() {
  return ['api', '/api/application/deploy', 'POST'] as const
}

export function getPostApiApplicationDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.application.deploy.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.application.deploy.post>[0]
      options?: Parameters<typeof client.api.application.deploy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.deploy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.application.deploy.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.application.deploy.post>[0]
          options?: Parameters<typeof client.api.application.deploy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApplicationDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiApplicationDeployMutationKey() {
  return ['api', '/api/application/deploy', 'DELETE'] as const
}

export function getDeleteApiApplicationDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.application.deploy.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.application.deploy.delete>[0]
      options?: Parameters<typeof client.api.application.deploy.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApplicationDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.deploy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApplicationDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.application.deploy.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.application.deploy.delete>[0]
          options?: Parameters<typeof client.api.application.deploy.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiApplicationDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiApplicationIdQueryKey(params: Parameters<typeof client.api.application>[0]) {
  return ['api', '/api/application/{id}', params] as const
}

export function getApiApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: Parameters<ReturnType<typeof client.api.application>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiApplicationIdQueryKey>
  >({
    queryKey: getApiApplicationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .application(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.application>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiApplicationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.application>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiApplicationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiApplicationIdMutationKey() {
  return ['api', '/api/application/{id}', 'DELETE'] as const
}

export function getDeleteApiApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiApplicationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFilterQueryKey() {
  return ['api', '/api/filter'] as const
}

export function getApiFilterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.get>>['error'], null>,
>(options?: Parameters<typeof client.api.filter.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFilterQueryKey>
  >({
    queryKey: getApiFilterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.filter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFilter<
  TData = Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.filter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFilter<
  TData = Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.filter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiFilterMutationKey() {
  return ['api', '/api/filter', 'POST'] as const
}

export function getPostApiFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.filter.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.filter.post>[0]
      options?: Parameters<typeof client.api.filter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.filter.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.filter.post>[0]
          options?: Parameters<typeof client.api.filter.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFilterFileIdQueryKey(params: Parameters<typeof client.api.filter.file>[0]) {
  return ['api', '/api/filter/file/{id}', params] as const
}

export function getApiFilterFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.filter.file>[0],
  options?: Parameters<ReturnType<typeof client.api.filter.file>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFilterFileIdQueryKey>
  >({
    queryKey: getApiFilterFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.filter
        .file(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiFilterFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.filter.file>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilterFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.filter.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFilterFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFilterFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.filter.file>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilterFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.filter.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFilterFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFilterIdQueryKey(params: Parameters<typeof client.api.filter>[0]) {
  return ['api', '/api/filter/{id}', params] as const
}

export function getApiFilterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.filter>[0],
  options?: Parameters<ReturnType<typeof client.api.filter>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFilterIdQueryKey>
  >({
    queryKey: getApiFilterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .filter(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiFilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.filter>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.filter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFilterIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.filter>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.filter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFilterIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiFilterIdMutationKey() {
  return ['api', '/api/filter/{id}', 'DELETE'] as const
}

export function getDeleteApiFilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.filter>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.filter>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.filter>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.filter(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiFilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.filter>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.filter>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.filter>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiFilterIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOamTypeQueryKey(params: Parameters<typeof client.api.oam>[0]) {
  return ['api', '/api/oam/{type}', params] as const
}

export function getApiOamTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.oam>[0],
  options?: Parameters<ReturnType<typeof client.api.oam>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOamTypeQueryKey>
  >({
    queryKey: getApiOamTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .oam(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiOamType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.oam>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOamTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.oam>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOamTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOamType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.oam>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOamTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.oam>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOamTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiOamTypeMutationKey() {
  return ['api', '/api/oam/{type}', 'POST'] as const
}

export function getPostApiOamTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.oam>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.oam>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.oam>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOamTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oam(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOamType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.oam>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.oam>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.oam>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOamTypeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatternQueryKey() {
  return ['api', '/api/pattern'] as const
}

export function getApiPatternQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.get>>['error'], null>,
>(options?: Parameters<typeof client.api.pattern.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatternQueryKey>
  >({
    queryKey: getApiPatternQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pattern.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPattern<
  TData = Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatternQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pattern.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPatternQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPattern<
  TData = Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatternQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pattern.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPatternQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPatternMutationKey() {
  return ['api', '/api/pattern', 'POST'] as const
}

export function getPostApiPatternMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pattern.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.pattern.post>[0]
      options?: Parameters<typeof client.api.pattern.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPattern<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.pattern.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.pattern.post>[0]
          options?: Parameters<typeof client.api.pattern.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPatternMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPatternDeployMutationKey() {
  return ['api', '/api/pattern/deploy', 'POST'] as const
}

export function getPostApiPatternDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pattern.deploy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pattern.deploy.post>[0]
      options?: Parameters<typeof client.api.pattern.deploy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatternDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern.deploy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatternDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.pattern.deploy.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.pattern.deploy.post>[0]
          options?: Parameters<typeof client.api.pattern.deploy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPatternDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPatternDeployMutationKey() {
  return ['api', '/api/pattern/deploy', 'DELETE'] as const
}

export function getDeleteApiPatternDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.pattern.deploy.delete>[0]
      options?: Parameters<typeof client.api.pattern.deploy.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatternDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern.deploy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatternDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.pattern.deploy.delete>[0]
          options?: Parameters<typeof client.api.pattern.deploy.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiPatternDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatternIdQueryKey(params: Parameters<typeof client.api.pattern>[0]) {
  return ['api', '/api/pattern/{id}', params] as const
}

export function getApiPatternIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pattern>[0],
  options?: Parameters<ReturnType<typeof client.api.pattern>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatternIdQueryKey>
  >({
    queryKey: getApiPatternIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .pattern(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPatternId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pattern>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatternIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pattern>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPatternIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPatternId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pattern>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatternIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pattern>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPatternIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiPatternIdMutationKey() {
  return ['api', '/api/pattern/{id}', 'DELETE'] as const
}

export function getDeleteApiPatternIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pattern>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatternIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatternId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.pattern>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiPatternIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPerfProfileQueryKey() {
  return ['api', '/api/perf/profile'] as const
}

export function getApiPerfProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.perf.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfProfileQueryKey>
  >({
    queryKey: getApiPerfProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPerfProfile<
  TData = Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.perf.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPerfProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPerfProfile<
  TData = Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.perf.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPerfProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPerfProfileResultQueryKey() {
  return ['api', '/api/perf/profile/result'] as const
}

export function getApiPerfProfileResultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.result.get>>['error'], null>,
>(options?: Parameters<typeof client.api.perf.profile.result.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfProfileResultQueryKey>
  >({
    queryKey: getApiPerfProfileResultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf.profile.result.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPerfProfileResult<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.result.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfProfileResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.perf.profile.result.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPerfProfileResultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPerfProfileResult<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.result.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfProfileResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.perf.profile.result.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPerfProfileResultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPerfProfileResultIdQueryKey(
  params: Parameters<typeof client.api.perf.profile.result>[0],
) {
  return ['api', '/api/perf/profile/result/{id}', params] as const
}

export function getApiPerfProfileResultIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf.profile.result>[0],
  options?: Parameters<ReturnType<typeof client.api.perf.profile.result>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPerfProfileResultIdQueryKey>
  >({
    queryKey: getApiPerfProfileResultIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.perf.profile
        .result(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPerfProfileResultId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf.profile.result>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfProfileResultIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf.profile.result>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPerfProfileResultIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPerfProfileResultId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.perf.profile.result>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPerfProfileResultIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf.profile.result>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPerfProfileResultIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiProviderQueryKey(options?: Parameters<typeof client.api.provider.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/provider', keyArgs] as const
}

export function getApiProviderQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.get>>['error'], null>,
>(options?: Parameters<typeof client.api.provider.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProviderQueryKey>
  >({
    queryKey: getApiProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.provider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProvider<
  TData = Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProvider<
  TData = Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProviderCapabilitiesQueryKey() {
  return ['api', '/api/provider/capabilities'] as const
}

export function getApiProviderCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.capabilities.get>>['error'], null>,
>(options?: Parameters<typeof client.api.provider.capabilities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProviderCapabilitiesQueryKey>
  >({
    queryKey: getApiProviderCapabilitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.provider.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProviderCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProviderCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProviderCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProviderCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProviderCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProviderCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProviderExtensionQueryKey() {
  return ['api', '/api/provider/extension'] as const
}

export function getApiProviderExtensionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.extension.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.extension.get>>['error'], null>,
>(options?: Parameters<typeof client.api.provider.extension.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.provider.extension.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProviderExtensionQueryKey>
  >({
    queryKey: getApiProviderExtensionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.provider.extension.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProviderExtension<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.extension.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.extension.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.provider.extension.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProviderExtensionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.extension.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProviderExtensionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProviderExtension<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.extension.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.extension.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.provider.extension.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProviderExtensionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.extension.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProviderExtensionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProvidersQueryKey() {
  return ['api', '/api/providers'] as const
}

export function getApiProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProvidersQueryKey>
  >({
    queryKey: getApiProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProviders<
  TData = Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProviders<
  TData = Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSystemAdapterManageMutationKey() {
  return ['api', '/api/system/adapter/manage', 'POST'] as const
}

export function getPostApiSystemAdapterManageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.system.adapter.manage.post>[0]
      options?: Parameters<typeof client.api.system.adapter.manage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemAdapterManageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.adapter.manage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemAdapterManage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.system.adapter.manage.post>[0]
          options?: Parameters<typeof client.api.system.adapter.manage.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemAdapterManageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiSystemAdapterManageMutationKey() {
  return ['api', '/api/system/adapter/manage', 'DELETE'] as const
}

export function getDeleteApiSystemAdapterManageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.adapter.manage.delete>[0]
      options?: Parameters<typeof client.api.system.adapter.manage.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSystemAdapterManageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.adapter.manage.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSystemAdapterManage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.system.adapter.manage.delete>[0]
          options?: Parameters<typeof client.api.system.adapter.manage.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSystemAdapterManageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSystemAdapterOperationMutationKey() {
  return ['api', '/api/system/adapter/operation', 'POST'] as const
}

export function getPostApiSystemAdapterOperationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.adapter.operation.post>[0]
      options?: Parameters<typeof client.api.system.adapter.operation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemAdapterOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.adapter.operation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemAdapterOperation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.system.adapter.operation.post>[0]
          options?: Parameters<typeof client.api.system.adapter.operation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemAdapterOperationMutationOptions<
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

export function getApiSystemAdaptersQueryKey(
  options?: Parameters<typeof client.api.system.adapters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/system/adapters', keyArgs] as const
}

export function getApiSystemAdaptersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.adapters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.adapters.get>>['error'], null>,
>(options?: Parameters<typeof client.api.system.adapters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.adapters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemAdaptersQueryKey>
  >({
    queryKey: getApiSystemAdaptersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.adapters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemAdapters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.adapters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.adapters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.adapters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemAdaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.adapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemAdaptersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemAdapters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.adapters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.adapters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.adapters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemAdaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.adapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemAdaptersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSystemKubernetesMutationKey() {
  return ['api', '/api/system/kubernetes', 'POST'] as const
}

export function getPostApiSystemKubernetesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.kubernetes.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.kubernetes.post>[0]
      options?: Parameters<typeof client.api.system.kubernetes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemKubernetesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.kubernetes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemKubernetes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.kubernetes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.system.kubernetes.post>[0]
          options?: Parameters<typeof client.api.system.kubernetes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemKubernetesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiSystemKubernetesMutationKey() {
  return ['api', '/api/system/kubernetes', 'DELETE'] as const
}

export function getDeleteApiSystemKubernetesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.kubernetes.delete>[0]
      options?: Parameters<typeof client.api.system.kubernetes.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSystemKubernetesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.kubernetes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSystemKubernetes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.system.kubernetes.delete>[0]
          options?: Parameters<typeof client.api.system.kubernetes.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSystemKubernetesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSystemKubernetesContextsMutationKey() {
  return ['api', '/api/system/kubernetes/contexts', 'POST'] as const
}

export function getPostApiSystemKubernetesContextsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.kubernetes.contexts.post>[0]
      options?: Parameters<typeof client.api.system.kubernetes.contexts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemKubernetesContextsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.kubernetes.contexts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemKubernetesContexts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.system.kubernetes.contexts.post>[0]
          options?: Parameters<typeof client.api.system.kubernetes.contexts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemKubernetesContextsMutationOptions<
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

export function getApiSystemKubernetesPingQueryKey() {
  return ['api', '/api/system/kubernetes/ping'] as const
}

export function getApiSystemKubernetesPingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.system.kubernetes.ping.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemKubernetesPingQueryKey>
  >({
    queryKey: getApiSystemKubernetesPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.kubernetes.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemKubernetesPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemKubernetesPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.kubernetes.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemKubernetesPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemKubernetesPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemKubernetesPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.kubernetes.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemKubernetesPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSystemMeshsyncGrafanaQueryKey() {
  return ['api', '/api/system/meshsync/grafana'] as const
}

export function getApiSystemMeshsyncGrafanaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.system.meshsync.grafana.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemMeshsyncGrafanaQueryKey>
  >({
    queryKey: getApiSystemMeshsyncGrafanaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.meshsync.grafana.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemMeshsyncGrafana<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemMeshsyncGrafanaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.meshsync.grafana.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemMeshsyncGrafanaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemMeshsyncGrafana<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemMeshsyncGrafanaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.meshsync.grafana.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemMeshsyncGrafanaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSystemMeshsyncPrometheusQueryKey() {
  return ['api', '/api/system/meshsync/prometheus'] as const
}

export function getApiSystemMeshsyncPrometheusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.system.meshsync.prometheus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemMeshsyncPrometheusQueryKey>
  >({
    queryKey: getApiSystemMeshsyncPrometheusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.meshsync.prometheus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemMeshsyncPrometheus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemMeshsyncPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.meshsync.prometheus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSystemMeshsyncPrometheusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSystemMeshsyncPrometheus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemMeshsyncPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.meshsync.prometheus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSystemMeshsyncPrometheusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSystemSyncQueryKey() {
  return ['api', '/api/system/sync'] as const
}

export function getApiSystemSyncQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.sync.get>>['error'], null>,
>(options?: Parameters<typeof client.api.system.sync.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemSyncQueryKey>
  >({
    queryKey: getApiSystemSyncQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemSync<
  TData = Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemSync<
  TData = Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSystemVersionQueryKey() {
  return ['api', '/api/system/version'] as const
}

export function getApiSystemVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(options?: Parameters<typeof client.api.system.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemVersionQueryKey>
  >({
    queryKey: getApiSystemVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTelemetryMetricsBoardImportMutationKey() {
  return ['api', '/api/telemetry/metrics/board_import', 'POST'] as const
}

export function getPostApiTelemetryMetricsBoardImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsBoardImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.board_import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsBoardImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[0]
          options?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTelemetryMetricsBoardImportMutationOptions<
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

export function getPostApiTelemetryMetricsBoardsMutationKey() {
  return ['api', '/api/telemetry/metrics/boards', 'POST'] as const
}

export function getPostApiTelemetryMetricsBoardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.telemetry.metrics.boards.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsBoardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsBoards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.telemetry.metrics.boards.post>[0]
          options?: Parameters<typeof client.api.telemetry.metrics.boards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTelemetryMetricsBoardsMutationOptions<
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

export function getApiTelemetryMetricsConfigQueryKey() {
  return ['api', '/api/telemetry/metrics/config'] as const
}

export function getApiTelemetryMetricsConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.config.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsConfigQueryKey>
  >({
    queryKey: getApiTelemetryMetricsConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTelemetryMetricsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTelemetryMetricsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTelemetryMetricsConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/config', 'POST'] as const
}

export function getPostApiTelemetryMetricsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.telemetry.metrics.config.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.telemetry.metrics.config.post>[0]
          options?: Parameters<typeof client.api.telemetry.metrics.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTelemetryMetricsConfigMutationOptions<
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

export function getDeleteApiTelemetryMetricsConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/config', 'DELETE'] as const
}

export function getDeleteApiTelemetryMetricsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.config.delete>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.config.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTelemetryMetricsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTelemetryMetricsConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.telemetry.metrics.config.delete>[0]
          options?: Parameters<typeof client.api.telemetry.metrics.config.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTelemetryMetricsConfigMutationOptions<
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

export function getApiTelemetryMetricsGrafanaBoardsQueryKey(
  options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/telemetry/metrics/grafana/boards', keyArgs] as const
}

export function getApiTelemetryMetricsGrafanaBoardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsGrafanaBoardsQueryKey>
  >({
    queryKey: getApiTelemetryMetricsGrafanaBoardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsGrafanaBoards<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTelemetryMetricsGrafanaBoardsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsGrafanaBoards<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTelemetryMetricsGrafanaBoardsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiTelemetryMetricsGrafanaBoardsMutationKey() {
  return ['api', '/api/telemetry/metrics/grafana/boards', 'POST'] as const
}

export function getPostApiTelemetryMetricsGrafanaBoardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsGrafanaBoardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsGrafanaBoards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[0]
          options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTelemetryMetricsGrafanaBoardsMutationOptions<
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

export function getApiTelemetryMetricsGrafanaConfigQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/config'] as const
}

export function getApiTelemetryMetricsGrafanaConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsGrafanaConfigQueryKey>
  >({
    queryKey: getApiTelemetryMetricsGrafanaConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsGrafanaConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTelemetryMetricsGrafanaConfigQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsGrafanaConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTelemetryMetricsGrafanaConfigQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiTelemetryMetricsGrafanaConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/grafana/config', 'POST'] as const
}

export function getPostApiTelemetryMetricsGrafanaConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsGrafanaConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsGrafanaConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[0]
          options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTelemetryMetricsGrafanaConfigMutationOptions<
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

export function getDeleteApiTelemetryMetricsGrafanaConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/grafana/config', 'DELETE'] as const
}

export function getDeleteApiTelemetryMetricsGrafanaConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTelemetryMetricsGrafanaConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.config.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTelemetryMetricsGrafanaConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[0]
          options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTelemetryMetricsGrafanaConfigMutationOptions<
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

export function getApiTelemetryMetricsGrafanaPingQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/ping'] as const
}

export function getApiTelemetryMetricsGrafanaPingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.grafana.ping.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsGrafanaPingQueryKey>
  >({
    queryKey: getApiTelemetryMetricsGrafanaPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsGrafanaPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTelemetryMetricsGrafanaPingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsGrafanaPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTelemetryMetricsGrafanaPingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiTelemetryMetricsGrafanaQueryQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/query'] as const
}

export function getApiTelemetryMetricsGrafanaQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.grafana.query.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsGrafanaQueryQueryKey>
  >({
    queryKey: getApiTelemetryMetricsGrafanaQueryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsGrafanaQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTelemetryMetricsGrafanaQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsGrafanaQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTelemetryMetricsGrafanaQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiTelemetryMetricsGrafanaScanQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/scan'] as const
}

export function getApiTelemetryMetricsGrafanaScanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.grafana.scan.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsGrafanaScanQueryKey>
  >({
    queryKey: getApiTelemetryMetricsGrafanaScanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.scan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsGrafanaScan<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaScanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.scan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTelemetryMetricsGrafanaScanQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsGrafanaScan<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsGrafanaScanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.scan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTelemetryMetricsGrafanaScanQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiTelemetryMetricsPingQueryKey() {
  return ['api', '/api/telemetry/metrics/ping'] as const
}

export function getApiTelemetryMetricsPingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.ping.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsPingQueryKey>
  >({
    queryKey: getApiTelemetryMetricsPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTelemetryMetricsPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTelemetryMetricsPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTelemetryMetricsQueryQueryKey() {
  return ['api', '/api/telemetry/metrics/query'] as const
}

export function getApiTelemetryMetricsQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.telemetry.metrics.query.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsQueryQueryKey>
  >({
    queryKey: getApiTelemetryMetricsQueryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTelemetryMetricsQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTelemetryMetricsQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTelemetryMetricsStaticBoardQueryKey() {
  return ['api', '/api/telemetry/metrics/static-board'] as const
}

export function getApiTelemetryMetricsStaticBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.telemetry.metrics)['static-board']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTelemetryMetricsStaticBoardQueryKey>
  >({
    queryKey: getApiTelemetryMetricsStaticBoardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.telemetry.metrics['static-board'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTelemetryMetricsStaticBoard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsStaticBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.telemetry.metrics)['static-board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTelemetryMetricsStaticBoardQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTelemetryMetricsStaticBoard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTelemetryMetricsStaticBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.telemetry.metrics)['static-board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTelemetryMetricsStaticBoardQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUserLoginQueryKey() {
  return ['api', '/api/user/login'] as const
}

export function getApiUserLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.login.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserLoginQueryKey>
  >({
    queryKey: getApiUserLoginQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserLogin<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserLogin<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUserLogoutQueryKey() {
  return ['api', '/api/user/logout'] as const
}

export function getApiUserLogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserLogoutQueryKey>
  >({
    queryKey: getApiUserLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserLogout<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserLogout<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUserPerformanceProfilesQueryKey() {
  return ['api', '/api/user/performance/profiles'] as const
}

export function getApiUserPerformanceProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.user.performance.profiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserPerformanceProfilesQueryKey>
  >({
    queryKey: getApiUserPerformanceProfilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.performance.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserPerformanceProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.performance.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserPerformanceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserPerformanceProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.performance.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserPerformanceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserPerformanceProfilesMutationKey() {
  return ['api', '/api/user/performance/profiles', 'POST'] as const
}

export function getPostApiUserPerformanceProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.performance.profiles.post>[0]
      options?: Parameters<typeof client.api.user.performance.profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserPerformanceProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.performance.profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserPerformanceProfiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.performance.profiles.post>[0]
          options?: Parameters<typeof client.api.user.performance.profiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserPerformanceProfilesMutationOptions<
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

export function getApiUserPerformanceProfilesResultsQueryKey() {
  return ['api', '/api/user/performance/profiles/results'] as const
}

export function getApiUserPerformanceProfilesResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.user.performance.profiles.results.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserPerformanceProfilesResultsQueryKey>
  >({
    queryKey: getApiUserPerformanceProfilesResultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.performance.profiles.results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserPerformanceProfilesResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.performance.profiles.results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserPerformanceProfilesResultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserPerformanceProfilesResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.performance.profiles.results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserPerformanceProfilesResultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUserPerformanceProfilesIdQueryKey(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
) {
  return ['api', '/api/user/performance/profiles/{id}', params] as const
}

export function getApiUserPerformanceProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserPerformanceProfilesIdQueryKey>
  >({
    queryKey: getApiUserPerformanceProfilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.performance
        .profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserPerformanceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserPerformanceProfilesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserPerformanceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserPerformanceProfilesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiUserPerformanceProfilesIdMutationKey() {
  return ['api', '/api/user/performance/profiles/{id}', 'DELETE'] as const
}

export function getDeleteApiUserPerformanceProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.performance.profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserPerformanceProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.performance
        .profiles(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserPerformanceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserPerformanceProfilesIdMutationOptions<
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

export function getApiUserPerformanceProfilesIdResultsQueryKey(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
) {
  return ['api', '/api/user/performance/profiles/{id}/results', params] as const
}

export function getApiUserPerformanceProfilesIdResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: Parameters<
    ReturnType<typeof client.api.user.performance.profiles>['results']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserPerformanceProfilesIdResultsQueryKey>
  >({
    queryKey: getApiUserPerformanceProfilesIdResultsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.performance
        .profiles(params)
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserPerformanceProfilesIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesIdResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.user.performance.profiles>['results']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserPerformanceProfilesIdResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserPerformanceProfilesIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesIdResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.user.performance.profiles>['results']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserPerformanceProfilesIdResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUserPerformanceProfilesIdRunQueryKey(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
) {
  return ['api', '/api/user/performance/profiles/{id}/run', params] as const
}

export function getApiUserPerformanceProfilesIdRunQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserPerformanceProfilesIdRunQueryKey>
  >({
    queryKey: getApiUserPerformanceProfilesIdRunQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.performance
        .profiles(params)
        .run.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserPerformanceProfilesIdRun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesIdRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserPerformanceProfilesIdRunQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserPerformanceProfilesIdRun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.performance.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPerformanceProfilesIdRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserPerformanceProfilesIdRunQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUserPrefsQueryKey() {
  return ['api', '/api/user/prefs'] as const
}

export function getApiUserPrefsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.prefs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserPrefsQueryKey>
  >({
    queryKey: getApiUserPrefsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.prefs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserPrefs<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.prefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserPrefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserPrefs<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.prefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserPrefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserPrefsMutationKey() {
  return ['api', '/api/user/prefs', 'POST'] as const
}

export function getPostApiUserPrefsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.prefs.post>[0]
      options?: Parameters<typeof client.api.user.prefs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserPrefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.prefs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.prefs.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.user.prefs.post>[0]
          options?: Parameters<typeof client.api.user.prefs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserPrefsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserPrefsPerfQueryKey(
  options?: Parameters<typeof client.api.user.prefs.perf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/prefs/perf', keyArgs] as const
}

export function getApiUserPrefsPerfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.prefs.perf.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserPrefsPerfQueryKey>
  >({
    queryKey: getApiUserPrefsPerfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.prefs.perf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserPrefsPerf<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPrefsPerfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.prefs.perf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserPrefsPerfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserPrefsPerf<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserPrefsPerfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.prefs.perf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserPrefsPerfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserPrefsPerfMutationKey() {
  return ['api', '/api/user/prefs/perf', 'POST'] as const
}

export function getPostApiUserPrefsPerfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.prefs.perf.post>[0]
      options?: Parameters<typeof client.api.user.prefs.perf.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserPrefsPerfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.prefs.perf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserPrefsPerf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.prefs.perf.post>[0]
          options?: Parameters<typeof client.api.user.prefs.perf.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserPrefsPerfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiUserPrefsPerfMutationKey() {
  return ['api', '/api/user/prefs/perf', 'DELETE'] as const
}

export function getDeleteApiUserPrefsPerfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.prefs.perf.delete>[0]
      options?: Parameters<typeof client.api.user.prefs.perf.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserPrefsPerfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.prefs.perf.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserPrefsPerf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.user.prefs.perf.delete>[0]
          options?: Parameters<typeof client.api.user.prefs.perf.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserPrefsPerfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserSchedulesQueryKey() {
  return ['api', '/api/user/schedules'] as const
}

export function getApiUserSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserSchedulesQueryKey>
  >({
    queryKey: getApiUserSchedulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserSchedulesMutationKey() {
  return ['api', '/api/user/schedules', 'POST'] as const
}

export function getPostApiUserSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.schedules.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.schedules.post>[0]
      options?: Parameters<typeof client.api.user.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.schedules.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.user.schedules.post>[0]
          options?: Parameters<typeof client.api.user.schedules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserSchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserSchedulesIdQueryKey(
  params: Parameters<typeof client.api.user.schedules>[0],
) {
  return ['api', '/api/user/schedules/{id}', params] as const
}

export function getApiUserSchedulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.schedules>[0],
  options?: Parameters<ReturnType<typeof client.api.user.schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserSchedulesIdQueryKey>
  >({
    queryKey: getApiUserSchedulesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user
        .schedules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.schedules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserSchedulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserSchedulesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.schedules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserSchedulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserSchedulesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiUserSchedulesIdMutationKey() {
  return ['api', '/api/user/schedules/{id}', 'DELETE'] as const
}

export function getDeleteApiUserSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserSchedulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiUserTokenQueryKey() {
  return ['api', '/api/user/token'] as const
}

export function getApiUserTokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserTokenQueryKey>
  >({
    queryKey: getApiUserTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserToken<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserToken<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserTokenMutationKey() {
  return ['api', '/api/user/token', 'POST'] as const
}

export function getPostApiUserTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.token.post>[0]
      options?: Parameters<typeof client.api.user.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.token.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.user.token.post>[0]
          options?: Parameters<typeof client.api.user.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProviderQueryKey() {
  return ['provider', '/provider'] as const
}

export function getProviderQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.provider.get>>['error'], null>,
>(options?: Parameters<typeof client.provider.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProviderQueryKey>
  >({
    queryKey: getProviderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.provider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProvider<
  TData = Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.provider.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.provider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProvider<
  TData = Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.provider.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.provider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
