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

export function getPostApiAdminUsersMutationKey() {
  return ['api', '/api/admin/users', 'POST'] as const
}

export function getPostApiAdminUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.users.post>[0]
      options?: Parameters<typeof client.api.admin.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.admin.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.admin.users.post>[0]
          options?: Parameters<typeof client.api.admin.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiArticlesQueryKey(options?: Parameters<typeof client.api.articles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles', keyArgs] as const
}

export function getApiArticlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesQueryKey>
  >({
    queryKey: getApiArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticles<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArticles<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiArticlesMutationKey() {
  return ['api', '/api/articles', 'POST'] as const
}

export function getPostApiArticlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.articles.post>[0]
      options?: Parameters<typeof client.api.articles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.articles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.articles.post>[0]
          options?: Parameters<typeof client.api.articles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiArticlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiArticlesLatestQueryKey(
  options?: Parameters<typeof client.api.articles.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/latest', keyArgs] as const
}

export function getApiArticlesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesLatestQueryKey>
  >({
    queryKey: getApiArticlesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticlesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArticlesLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArticlesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArticlesLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiArticlesMeQueryKey(
  options?: Parameters<typeof client.api.articles.me.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me', keyArgs] as const
}

export function getApiArticlesMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeQueryKey>
  >({
    queryKey: getApiArticlesMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticlesMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArticlesMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArticlesMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArticlesMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiArticlesMeAllQueryKey(
  options?: Parameters<typeof client.api.articles.me.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/all', keyArgs] as const
}

export function getApiArticlesMeAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.all.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.me.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.articles.me.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeAllQueryKey>
  >({
    queryKey: getApiArticlesMeAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticlesMeAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArticlesMeAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArticlesMeAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArticlesMeAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiArticlesMePublishedQueryKey(
  options?: Parameters<typeof client.api.articles.me.published.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/published', keyArgs] as const
}

export function getApiArticlesMePublishedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.published.get>>['error'], null>,
>(options?: Parameters<typeof client.api.articles.me.published.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMePublishedQueryKey>
  >({
    queryKey: getApiArticlesMePublishedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.published.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticlesMePublished<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.published.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMePublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.published.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArticlesMePublishedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArticlesMePublished<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.published.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMePublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.published.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArticlesMePublishedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiArticlesMeUnpublishedQueryKey(
  options?: Parameters<typeof client.api.articles.me.unpublished.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/unpublished', keyArgs] as const
}

export function getApiArticlesMeUnpublishedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
  >({
    queryKey: getApiArticlesMeUnpublishedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.articles.me.unpublished.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticlesMeUnpublished<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArticlesMeUnpublishedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArticlesMeUnpublished<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArticlesMeUnpublishedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiArticlesIdQueryKey(params: Parameters<typeof client.api.articles>[0]) {
  return ['api', '/api/articles/{id}', params] as const
}

export function getApiArticlesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesIdQueryKey>
  >({
    queryKey: getApiArticlesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .articles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticlesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArticlesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArticlesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArticlesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiArticlesIdMutationKey() {
  return ['api', '/api/articles/{id}', 'PUT'] as const
}

export function getPutApiArticlesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.articles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.articles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiArticlesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.articles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiArticlesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.articles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.articles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.articles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiArticlesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiArticlesIdUnpublishMutationKey() {
  return ['api', '/api/articles/{id}/unpublish', 'PUT'] as const
}

export function getPutApiArticlesIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiArticlesIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.articles(params).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiArticlesIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.articles>['unpublish']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.articles>['unpublish']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiArticlesIdUnpublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiArticlesUsernameSlugQueryKey(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
) {
  return ['api', '/api/articles/{username}/{slug}', params, params2] as const
}

export function getApiArticlesUsernameSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
  >({
    queryKey: getApiArticlesUsernameSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .articles(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiArticlesUsernameSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiArticlesUsernameSlugQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiArticlesUsernameSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.articles>[0],
  params2: Parameters<ReturnType<typeof client.api.articles>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiArticlesUsernameSlugQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCommentsQueryKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function getApiCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsQueryKey>
  >({
    queryKey: getApiCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiCommentsIdQueryKey(params: Parameters<typeof client.api.comments>[0]) {
  return ['api', '/api/comments/{id}', params] as const
}

export function getApiCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsIdQueryKey>
  >({
    queryKey: getApiCommentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDisplayAdsQueryKey() {
  return ['api', '/api/display_ads'] as const
}

export function getApiDisplayAdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.display_ads.get>>['error'], null>,
>(options?: Parameters<typeof client.api.display_ads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDisplayAdsQueryKey>
  >({
    queryKey: getApiDisplayAdsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.display_ads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDisplayAds<
  TData = Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.display_ads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisplayAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.display_ads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDisplayAdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDisplayAds<
  TData = Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.display_ads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisplayAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.display_ads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDisplayAdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiDisplayAdsMutationKey() {
  return ['api', '/api/display_ads', 'POST'] as const
}

export function getPostApiDisplayAdsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.display_ads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.display_ads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.display_ads.post>[0]
      options?: Parameters<typeof client.api.display_ads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDisplayAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.display_ads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDisplayAds<
  TError = Exclude<Awaited<ReturnType<typeof client.api.display_ads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.display_ads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.display_ads.post>[0]
          options?: Parameters<typeof client.api.display_ads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDisplayAdsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDisplayAdsIdQueryKey(params: Parameters<typeof client.api.display_ads>[0]) {
  return ['api', '/api/display_ads/{id}', params] as const
}

export function getApiDisplayAdsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.display_ads>[0],
  options?: Parameters<ReturnType<typeof client.api.display_ads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDisplayAdsIdQueryKey>
  >({
    queryKey: getApiDisplayAdsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .display_ads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDisplayAdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.display_ads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisplayAdsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.display_ads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDisplayAdsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDisplayAdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.display_ads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisplayAdsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.display_ads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDisplayAdsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiDisplayAdsIdMutationKey() {
  return ['api', '/api/display_ads/{id}', 'PUT'] as const
}

export function getPutApiDisplayAdsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.display_ads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.display_ads>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.display_ads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDisplayAdsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.display_ads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDisplayAdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.display_ads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.display_ads>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.display_ads>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiDisplayAdsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiDisplayAdsIdUnpublishMutationKey() {
  return ['api', '/api/display_ads/{id}/unpublish', 'PUT'] as const
}

export function getPutApiDisplayAdsIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.display_ads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.display_ads>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.display_ads>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDisplayAdsIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.display_ads(params).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDisplayAdsIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.display_ads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['unpublish']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.display_ads>['unpublish']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.display_ads>['unpublish']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiDisplayAdsIdUnpublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiFollowersUsersQueryKey(
  options?: Parameters<typeof client.api.followers.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/followers/users', keyArgs] as const
}

export function getApiFollowersUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.followers.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.followers.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.followers.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.followers.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFollowersUsersQueryKey>
  >({
    queryKey: getApiFollowersUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.followers.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFollowersUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.followers.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.followers.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.followers.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFollowersUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.followers.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFollowersUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFollowersUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.followers.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.followers.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.followers.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFollowersUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.followers.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFollowersUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFollowsTagsQueryKey() {
  return ['api', '/api/follows/tags'] as const
}

export function getApiFollowsTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.follows.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFollowsTagsQueryKey>
  >({
    queryKey: getApiFollowsTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.follows.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFollowsTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFollowsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.follows.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFollowsTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFollowsTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFollowsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.follows.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFollowsTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiOrganizationsUsernameQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{username}', params] as const
}

export function getApiOrganizationsUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsUsernameQueryKey>
  >({
    queryKey: getApiOrganizationsUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrganizationsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiOrganizationsUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiOrganizationsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiOrganizationsUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiOrganizationsUsernameArticlesQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{username}/articles', params, keyArgs] as const
}

export function getApiOrganizationsUsernameArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsUsernameArticlesQueryKey>
  >({
    queryKey: getApiOrganizationsUsernameArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrganizationsUsernameArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsUsernameArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiOrganizationsUsernameArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiOrganizationsUsernameArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsUsernameArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiOrganizationsUsernameArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiOrganizationsUsernameUsersQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{username}/users', params, keyArgs] as const
}

export function getApiOrganizationsUsernameUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsUsernameUsersQueryKey>
  >({
    queryKey: getApiOrganizationsUsernameUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrganizationsUsernameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsUsernameUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiOrganizationsUsernameUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiOrganizationsUsernameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsUsernameUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiOrganizationsUsernameUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPagesQueryKey() {
  return ['api', '/api/pages'] as const
}

export function getApiPagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.pages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPagesQueryKey>
  >({
    queryKey: getApiPagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPages<
  TData = Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPages<
  TData = Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPagesMutationKey() {
  return ['api', '/api/pages', 'POST'] as const
}

export function getPostApiPagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pages.post>[0]
      options?: Parameters<typeof client.api.pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.pages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.pages.post>[0]
          options?: Parameters<typeof client.api.pages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPagesIdQueryKey(params: Parameters<typeof client.api.pages>[0]) {
  return ['api', '/api/pages/{id}', params] as const
}

export function getApiPagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPagesIdQueryKey>
  >({
    queryKey: getApiPagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .pages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiPagesIdMutationKey() {
  return ['api', '/api/pages/{id}', 'PUT'] as const
}

export function getPutApiPagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.pages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.pages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.pages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiPagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPagesIdMutationKey() {
  return ['api', '/api/pages/{id}', 'DELETE'] as const
}

export function getDeleteApiPagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.pages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.pages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.pages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.pages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiPagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPodcastEpisodesQueryKey(
  options?: Parameters<typeof client.api.podcast_episodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcast_episodes', keyArgs] as const
}

export function getApiPodcastEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.podcast_episodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPodcastEpisodesQueryKey>
  >({
    queryKey: getApiPodcastEpisodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.podcast_episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPodcastEpisodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPodcastEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.podcast_episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPodcastEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPodcastEpisodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcast_episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPodcastEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.podcast_episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPodcastEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProfileImagesUsernameQueryKey(
  params: Parameters<typeof client.api.profile_images>[0],
) {
  return ['api', '/api/profile_images/{username}', params] as const
}

export function getApiProfileImagesUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.profile_images>[0],
  options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProfileImagesUsernameQueryKey>
  >({
    queryKey: getApiProfileImagesUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .profile_images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiProfileImagesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.profile_images>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileImagesUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiProfileImagesUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiProfileImagesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.profile_images>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileImagesUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiProfileImagesUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiReactionsMutationKey() {
  return ['api', '/api/reactions', 'POST'] as const
}

export function getPostApiReactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactions.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.reactions.post>[0]
      options: Parameters<typeof client.api.reactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiReactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.reactions.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.reactions.post>[0]
          options: Parameters<typeof client.api.reactions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiReactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiReactionsToggleMutationKey() {
  return ['api', '/api/reactions/toggle', 'POST'] as const
}

export function getPostApiReactionsToggleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.reactions.toggle.post>[0]
      options: Parameters<typeof client.api.reactions.toggle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReactionsToggleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reactions.toggle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiReactionsToggle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactions.toggle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.reactions.toggle.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.reactions.toggle.post>[0]
          options: Parameters<typeof client.api.reactions.toggle.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiReactionsToggleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiReadinglistQueryKey(
  options?: Parameters<typeof client.api.readinglist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/readinglist', keyArgs] as const
}

export function getApiReadinglistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.readinglist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReadinglistQueryKey>
  >({
    queryKey: getApiReadinglistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.readinglist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReadinglist<
  TData = Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReadinglistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.readinglist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReadinglistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReadinglist<
  TData = Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReadinglistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.readinglist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReadinglistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTagsQueryKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function getApiTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersMeQueryKey() {
  return ['api', '/api/users/me'] as const
}

export function getApiUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersMeQueryKey>
  >({
    queryKey: getApiUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersIdQueryKey(params: Parameters<typeof client.api.users>[0]) {
  return ['api', '/api/users/{id}', params] as const
}

export function getApiUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >({
    queryKey: getApiUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiUsersIdSuspendMutationKey() {
  return ['api', '/api/users/{id}/suspend', 'PUT'] as const
}

export function getPutApiUsersIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).suspend.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUsersIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['suspend']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['suspend']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUsersIdSuspendMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiUsersIdUnpublishMutationKey() {
  return ['api', '/api/users/{id}/unpublish', 'PUT'] as const
}

export function getPutApiUsersIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUsersIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['unpublish']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['unpublish']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUsersIdUnpublishMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiVideosQueryKey(options?: Parameters<typeof client.api.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/videos', keyArgs] as const
}

export function getApiVideosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(options?: Parameters<typeof client.api.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVideosQueryKey>
  >({
    queryKey: getApiVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiVideos<
  TData = Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiVideos<
  TData = Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
