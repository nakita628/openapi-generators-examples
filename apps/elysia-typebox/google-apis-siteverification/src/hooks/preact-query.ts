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

export function getTokenKey() {
  return ['token'] as const
}

export function getWebResourceKey() {
  return ['webResource'] as const
}

export function getPostTokenMutationKey() {
  return ['token', '/token', 'POST'] as const
}

export function getPostTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.token.post>[0]
      options?: Parameters<typeof client.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.token.post>[0]
          options?: Parameters<typeof client.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebResourceQueryKey() {
  return ['webResource', '/webResource'] as const
}

export function getWebResourceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.get>>['error'], null>,
>(options?: Parameters<typeof client.webResource.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebResourceQueryKey>
  >({
    queryKey: getWebResourceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webResource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebResource<
  TData = Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webResource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebResource<
  TData = Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webResource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebResourceMutationKey() {
  return ['webResource', '/webResource', 'POST'] as const
}

export function getPostWebResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webResource.post>[0]
      options: Parameters<typeof client.webResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebResource<
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webResource.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webResource.post>[0]
          options: Parameters<typeof client.webResource.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebResourceIdQueryKey(params: Parameters<typeof client.webResource>[0]) {
  return ['webResource', '/webResource/{id}', params] as const
}

export function getWebResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webResource>[0],
  options?: Parameters<ReturnType<typeof client.webResource>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebResourceIdQueryKey>
  >({
    queryKey: getWebResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webResource(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webResource>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webResource>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebResourceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webResource>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webResource>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebResourceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebResourceIdMutationKey() {
  return ['webResource', '/webResource/{id}', 'PUT'] as const
}

export function getPutWebResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webResource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webResource>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webResource>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webResource>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webResource>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webResource>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebResourceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebResourceIdMutationKey() {
  return ['webResource', '/webResource/{id}', 'DELETE'] as const
}

export function getDeleteWebResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webResource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webResource>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webResource>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webResource>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webResource>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webResource>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebResourceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchWebResourceIdMutationKey() {
  return ['webResource', '/webResource/{id}', 'PATCH'] as const
}

export function getPatchWebResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webResource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webResource>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webResource>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webResource>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webResource>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.webResource>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebResourceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
