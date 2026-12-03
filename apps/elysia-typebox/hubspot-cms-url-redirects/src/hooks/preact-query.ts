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

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsUrlRedirects202609QueryKey(
  options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/url-redirects/2026-09', keyArgs] as const
}

export function getCmsUrlRedirects202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsUrlRedirects202609QueryKey>
  >({
    queryKey: getCmsUrlRedirects202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['url-redirects']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsUrlRedirects202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsUrlRedirects202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsUrlRedirects202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsUrlRedirects202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCmsUrlRedirects202609MutationKey() {
  return ['cms', '/cms/url-redirects/2026-09', 'POST'] as const
}

export function getPostCmsUrlRedirects202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsUrlRedirects202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['url-redirects']['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsUrlRedirects202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[0]
          options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsUrlRedirects202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCmsUrlRedirects202609UrlMappingsQueryKey() {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings'] as const
}

export function getCmsUrlRedirects202609UrlMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsUrlRedirects202609UrlMappingsQueryKey>
  >({
    queryKey: getCmsUrlRedirects202609UrlMappingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['url-redirects']['2026-09']['url-mappings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsUrlRedirects202609UrlMappings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609UrlMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsUrlRedirects202609UrlMappingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsUrlRedirects202609UrlMappings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609UrlMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsUrlRedirects202609UrlMappingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsUrlRedirects202609UrlMappingsMutationKey() {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings', 'POST'] as const
}

export function getPostCmsUrlRedirects202609UrlMappingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>[0]
      options?: Parameters<
        (typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsUrlRedirects202609UrlMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['url-redirects']['2026-09']['url-mappings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsUrlRedirects202609UrlMappings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>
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
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms)['url-redirects']['2026-09']['url-mappings']['post']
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
  const mutationDefaults = getPostCmsUrlRedirects202609UrlMappingsMutationOptions<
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

export function getCmsUrlRedirects202609UrlMappingsIdQueryKey(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
) {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings/{id}', params] as const
}

export function getCmsUrlRedirects202609UrlMappingsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsUrlRedirects202609UrlMappingsIdQueryKey>
  >({
    queryKey: getCmsUrlRedirects202609UrlMappingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['url-redirects']['2026-09']
        ['url-mappings'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsUrlRedirects202609UrlMappingsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609UrlMappingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsUrlRedirects202609UrlMappingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsUrlRedirects202609UrlMappingsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609UrlMappingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsUrlRedirects202609UrlMappingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsUrlRedirects202609UrlMappingsIdMutationKey() {
  return ['cms', '/cms/url-redirects/2026-09/url-mappings/{id}', 'DELETE'] as const
}

export function getDeleteCmsUrlRedirects202609UrlMappingsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsUrlRedirects202609UrlMappingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['url-redirects']['2026-09']
        ['url-mappings'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsUrlRedirects202609UrlMappingsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']['url-mappings']>['delete']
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
  const mutationDefaults = getDeleteCmsUrlRedirects202609UrlMappingsIdMutationOptions<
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

export function getCmsUrlRedirects202609UrlRedirectIdQueryKey(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
) {
  return ['cms', '/cms/url-redirects/2026-09/{urlRedirectId}', params] as const
}

export function getCmsUrlRedirects202609UrlRedirectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsUrlRedirects202609UrlRedirectIdQueryKey>
  >({
    queryKey: getCmsUrlRedirects202609UrlRedirectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['url-redirects']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsUrlRedirects202609UrlRedirectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609UrlRedirectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsUrlRedirects202609UrlRedirectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsUrlRedirects202609UrlRedirectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsUrlRedirects202609UrlRedirectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsUrlRedirects202609UrlRedirectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsUrlRedirects202609UrlRedirectIdMutationKey() {
  return ['cms', '/cms/url-redirects/2026-09/{urlRedirectId}', 'DELETE'] as const
}

export function getDeleteCmsUrlRedirects202609UrlRedirectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsUrlRedirects202609UrlRedirectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['url-redirects']
        ['2026-09'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsUrlRedirects202609UrlRedirectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['delete']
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
  const mutationDefaults = getDeleteCmsUrlRedirects202609UrlRedirectIdMutationOptions<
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

export function getPatchCmsUrlRedirects202609UrlRedirectIdMutationKey() {
  return ['cms', '/cms/url-redirects/2026-09/{urlRedirectId}', 'PATCH'] as const
}

export function getPatchCmsUrlRedirects202609UrlRedirectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsUrlRedirects202609UrlRedirectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['url-redirects']
        ['2026-09'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsUrlRedirects202609UrlRedirectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['url-redirects']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.cms)['url-redirects']['2026-09']>['patch']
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
  const mutationDefaults = getPatchCmsUrlRedirects202609UrlRedirectIdMutationOptions<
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
