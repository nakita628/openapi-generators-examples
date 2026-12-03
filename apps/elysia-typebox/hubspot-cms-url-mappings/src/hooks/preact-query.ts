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

export function getUrlMappingsKey() {
  return ['url-mappings'] as const
}

export function getUrlMappings202609UrlMappingsQueryKey() {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings'] as const
}

export function getUrlMappings202609UrlMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUrlMappings202609UrlMappingsQueryKey>
  >({
    queryKey: getUrlMappings202609UrlMappingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['url-mappings']['2026-09']['url-mappings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUrlMappings202609UrlMappings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUrlMappings202609UrlMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUrlMappings202609UrlMappingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUrlMappings202609UrlMappings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUrlMappings202609UrlMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUrlMappings202609UrlMappingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUrlMappings202609UrlMappingsMutationKey() {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings', 'POST'] as const
}

export function getPostUrlMappings202609UrlMappingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[0]
      options?: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUrlMappings202609UrlMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['url-mappings']['2026-09']['url-mappings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostUrlMappings202609UrlMappings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']['post']>[0]
          options?: Parameters<
            (typeof client)['url-mappings']['2026-09']['url-mappings']['post']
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
  const mutationDefaults = getPostUrlMappings202609UrlMappingsMutationOptions<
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

export function getUrlMappings202609UrlMappingsIdQueryKey(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
) {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings/{id}', params] as const
}

export function getUrlMappings202609UrlMappingsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUrlMappings202609UrlMappingsIdQueryKey>
  >({
    queryKey: getUrlMappings202609UrlMappingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['url-mappings']['2026-09']
        ['url-mappings'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUrlMappings202609UrlMappingsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUrlMappings202609UrlMappingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUrlMappings202609UrlMappingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUrlMappings202609UrlMappingsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUrlMappings202609UrlMappingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUrlMappings202609UrlMappingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUrlMappings202609UrlMappingsIdMutationKey() {
  return ['url-mappings', '/url-mappings/2026-09/url-mappings/{id}', 'DELETE'] as const
}

export function getDeleteUrlMappings202609UrlMappingsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUrlMappings202609UrlMappingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['url-mappings']['2026-09']
        ['url-mappings'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUrlMappings202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['url-mappings']['2026-09']['url-mappings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['url-mappings']['2026-09']['url-mappings']>['delete']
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
  const mutationDefaults = getDeleteUrlMappings202609UrlMappingsIdMutationOptions<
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
