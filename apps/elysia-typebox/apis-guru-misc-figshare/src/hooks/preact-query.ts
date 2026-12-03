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

export function getAccountKey() {
  return ['account'] as const
}

export function getArticlesKey() {
  return ['articles'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getFileKey() {
  return ['file'] as const
}

export function getInstitutionKey() {
  return ['institution'] as const
}

export function getInstitutionsKey() {
  return ['institutions'] as const
}

export function getItemTypesKey() {
  return ['item_types'] as const
}

export function getLicensesKey() {
  return ['licenses'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountArticlesQueryKey(
  options?: Parameters<typeof client.account.articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/articles', keyArgs] as const
}

export function getAccountArticlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.get>>['error'], null>,
>(options?: Parameters<typeof client.account.articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesQueryKey>
  >({
    queryKey: getAccountArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticles<
  TData = Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountArticles<
  TData = Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountArticlesMutationKey() {
  return ['account', '/account/articles', 'POST'] as const
}

export function getPostAccountArticlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.articles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.articles.post>[0]
      options?: Parameters<typeof client.account.articles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.articles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.articles.post>[0]
          options?: Parameters<typeof client.account.articles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountArticlesExportQueryKey(
  options?: Parameters<typeof client.account.articles.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/articles/export', keyArgs] as const
}

export function getAccountArticlesExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.articles.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.get>>['error'], null>,
>(options?: Parameters<typeof client.account.articles.export.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.articles.export.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesExportQueryKey>
  >({
    queryKey: getAccountArticlesExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.articles.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.articles.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.articles.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountArticlesExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountArticlesExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.articles.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.articles.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountArticlesExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountArticlesExportMutationKey() {
  return ['account', '/account/articles/export', 'POST'] as const
}

export function getPostAccountArticlesExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.articles.export.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.account.articles.export.post>[0]
      options?: Parameters<typeof client.account.articles.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesExport<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.articles.export.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.account.articles.export.post>[0]
          options?: Parameters<typeof client.account.articles.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountArticlesSearchMutationKey() {
  return ['account', '/account/articles/search', 'POST'] as const
}

export function getPostAccountArticlesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.articles.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.articles.search.post>[0]
      options?: Parameters<typeof client.account.articles.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.articles.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.articles.search.post>[0]
          options?: Parameters<typeof client.account.articles.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountArticlesArticleIdQueryKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}', params] as const
}

export function getAccountArticlesArticleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: Parameters<ReturnType<typeof client.account.articles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountArticlesArticleIdMutationKey() {
  return ['account', '/account/articles/{article_id}', 'PUT'] as const
}

export function getPutAccountArticlesArticleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountArticlesArticleIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountArticlesArticleIdMutationKey() {
  return ['account', '/account/articles/{article_id}', 'DELETE'] as const
}

export function getDeleteAccountArticlesArticleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.articles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountArticlesArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.articles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountArticlesArticleIdMutationOptions<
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

export function getAccountArticlesArticleIdAuthorsQueryKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/authors', params] as const
}

export function getAccountArticlesArticleIdAuthorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: Parameters<ReturnType<typeof client.account.articles>['authors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdAuthorsQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdAuthorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .authors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdAuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['authors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdAuthorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdAuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['authors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdAuthorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountArticlesArticleIdAuthorsMutationKey() {
  return ['account', '/account/articles/{article_id}/authors', 'PUT'] as const
}

export function getPutAccountArticlesArticleIdAuthorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdAuthorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).authors.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountArticlesArticleIdAuthorsMutationOptions<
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

export function getPostAccountArticlesArticleIdAuthorsMutationKey() {
  return ['account', '/account/articles/{article_id}/authors', 'POST'] as const
}

export function getPostAccountArticlesArticleIdAuthorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdAuthorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).authors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesArticleIdAuthorsMutationOptions<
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

export function getDeleteAccountArticlesArticleIdAuthorsAuthorIdMutationKey() {
  return ['account', '/account/articles/{article_id}/authors/{author_id}', 'DELETE'] as const
}

export function getDeleteAccountArticlesArticleIdAuthorsAuthorIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['authors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountArticlesArticleIdAuthorsAuthorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .authors(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountArticlesArticleIdAuthorsAuthorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['authors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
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
  const mutationDefaults = getDeleteAccountArticlesArticleIdAuthorsAuthorIdMutationOptions<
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

export function getAccountArticlesArticleIdCategoriesQueryKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/categories', params] as const
}

export function getAccountArticlesArticleIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: Parameters<ReturnType<typeof client.account.articles>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdCategoriesQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountArticlesArticleIdCategoriesMutationKey() {
  return ['account', '/account/articles/{article_id}/categories', 'PUT'] as const
}

export function getPutAccountArticlesArticleIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountArticlesArticleIdCategoriesMutationOptions<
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

export function getPostAccountArticlesArticleIdCategoriesMutationKey() {
  return ['account', '/account/articles/{article_id}/categories', 'POST'] as const
}

export function getPostAccountArticlesArticleIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesArticleIdCategoriesMutationOptions<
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

export function getDeleteAccountArticlesArticleIdCategoriesCategoryIdMutationKey() {
  return ['account', '/account/articles/{article_id}/categories/{category_id}', 'DELETE'] as const
}

export function getDeleteAccountArticlesArticleIdCategoriesCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['categories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountArticlesArticleIdCategoriesCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .categories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountArticlesArticleIdCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['categories']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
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
  const mutationDefaults = getDeleteAccountArticlesArticleIdCategoriesCategoryIdMutationOptions<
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

export function getAccountArticlesArticleIdConfidentialityQueryKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/confidentiality', params] as const
}

export function getAccountArticlesArticleIdConfidentialityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdConfidentialityQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdConfidentialityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .confidentiality.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleIdConfidentiality<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdConfidentialityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdConfidentialityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleIdConfidentiality<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdConfidentialityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdConfidentialityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountArticlesArticleIdConfidentialityMutationKey() {
  return ['account', '/account/articles/{article_id}/confidentiality', 'PUT'] as const
}

export function getPutAccountArticlesArticleIdConfidentialityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdConfidentialityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .confidentiality.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.account.articles>['confidentiality']['put']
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
  const mutationDefaults = getPutAccountArticlesArticleIdConfidentialityMutationOptions<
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

export function getDeleteAccountArticlesArticleIdConfidentialityMutationKey() {
  return ['account', '/account/articles/{article_id}/confidentiality', 'DELETE'] as const
}

export function getDeleteAccountArticlesArticleIdConfidentialityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.account.articles>['confidentiality']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountArticlesArticleIdConfidentialityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .confidentiality.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.account.articles>['confidentiality']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.account.articles>['confidentiality']['delete']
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
  const mutationDefaults = getDeleteAccountArticlesArticleIdConfidentialityMutationOptions<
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

export function getAccountArticlesArticleIdEmbargoQueryKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/embargo', params] as const
}

export function getAccountArticlesArticleIdEmbargoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdEmbargoQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdEmbargoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .embargo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleIdEmbargo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdEmbargoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdEmbargoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleIdEmbargo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdEmbargoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdEmbargoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountArticlesArticleIdEmbargoMutationKey() {
  return ['account', '/account/articles/{article_id}/embargo', 'PUT'] as const
}

export function getPutAccountArticlesArticleIdEmbargoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdEmbargoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).embargo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountArticlesArticleIdEmbargoMutationOptions<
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

export function getDeleteAccountArticlesArticleIdEmbargoMutationKey() {
  return ['account', '/account/articles/{article_id}/embargo', 'DELETE'] as const
}

export function getDeleteAccountArticlesArticleIdEmbargoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountArticlesArticleIdEmbargoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).embargo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountArticlesArticleIdEmbargoMutationOptions<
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

export function getAccountArticlesArticleIdFilesQueryKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/files', params] as const
}

export function getAccountArticlesArticleIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: Parameters<ReturnType<typeof client.account.articles>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdFilesQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountArticlesArticleIdFilesMutationKey() {
  return ['account', '/account/articles/{article_id}/files', 'POST'] as const
}

export function getPostAccountArticlesArticleIdFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesArticleIdFilesMutationOptions<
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

export function getAccountArticlesArticleIdFilesFileIdQueryKey(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
) {
  return ['account', '/account/articles/{article_id}/files/{file_id}', params, params2] as const
}

export function getAccountArticlesArticleIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdFilesFileIdQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdFilesFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountArticlesArticleIdFilesFileIdMutationKey() {
  return ['account', '/account/articles/{article_id}/files/{file_id}', 'POST'] as const
}

export function getPostAccountArticlesArticleIdFilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .files(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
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
  const mutationDefaults = getPostAccountArticlesArticleIdFilesFileIdMutationOptions<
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

export function getDeleteAccountArticlesArticleIdFilesFileIdMutationKey() {
  return ['account', '/account/articles/{article_id}/files/{file_id}', 'DELETE'] as const
}

export function getDeleteAccountArticlesArticleIdFilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountArticlesArticleIdFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .files(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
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
  const mutationDefaults = getDeleteAccountArticlesArticleIdFilesFileIdMutationOptions<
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

export function getAccountArticlesArticleIdPrivateLinksQueryKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/private_links', params] as const
}

export function getAccountArticlesArticleIdPrivateLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountArticlesArticleIdPrivateLinksQueryKey>
  >({
    queryKey: getAccountArticlesArticleIdPrivateLinksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .articles(params)
        .private_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountArticlesArticleIdPrivateLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdPrivateLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountArticlesArticleIdPrivateLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountArticlesArticleIdPrivateLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountArticlesArticleIdPrivateLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountArticlesArticleIdPrivateLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountArticlesArticleIdPrivateLinksMutationKey() {
  return ['account', '/account/articles/{article_id}/private_links', 'POST'] as const
}

export function getPostAccountArticlesArticleIdPrivateLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdPrivateLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .private_links.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.account.articles>['private_links']['post']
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
  const mutationDefaults = getPostAccountArticlesArticleIdPrivateLinksMutationOptions<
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

export function getPutAccountArticlesArticleIdPrivateLinksLinkIdMutationKey() {
  return ['account', '/account/articles/{article_id}/private_links/{link_id}', 'PUT'] as const
}

export function getPutAccountArticlesArticleIdPrivateLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdPrivateLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .private_links(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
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
  const mutationDefaults = getPutAccountArticlesArticleIdPrivateLinksLinkIdMutationOptions<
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

export function getDeleteAccountArticlesArticleIdPrivateLinksLinkIdMutationKey() {
  return ['account', '/account/articles/{article_id}/private_links/{link_id}', 'DELETE'] as const
}

export function getDeleteAccountArticlesArticleIdPrivateLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountArticlesArticleIdPrivateLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .private_links(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountArticlesArticleIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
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
  const mutationDefaults = getDeleteAccountArticlesArticleIdPrivateLinksLinkIdMutationOptions<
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

export function getPostAccountArticlesArticleIdPublishMutationKey() {
  return ['account', '/account/articles/{article_id}/publish', 'POST'] as const
}

export function getPostAccountArticlesArticleIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesArticleIdPublishMutationOptions<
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

export function getPostAccountArticlesArticleIdReserveDoiMutationKey() {
  return ['account', '/account/articles/{article_id}/reserve_doi', 'POST'] as const
}

export function getPostAccountArticlesArticleIdReserveDoiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdReserveDoiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).reserve_doi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdReserveDoi<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesArticleIdReserveDoiMutationOptions<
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

export function getPostAccountArticlesArticleIdReserveHandleMutationKey() {
  return ['account', '/account/articles/{article_id}/reserve_handle', 'POST'] as const
}

export function getPostAccountArticlesArticleIdReserveHandleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.articles>['reserve_handle']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['reserve_handle']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdReserveHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .reserve_handle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdReserveHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.articles>['reserve_handle']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.account.articles>['reserve_handle']['post']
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
  const mutationDefaults = getPostAccountArticlesArticleIdReserveHandleMutationOptions<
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

export function getPostAccountArticlesArticleIdResourceMutationKey() {
  return ['account', '/account/articles/{article_id}/resource', 'POST'] as const
}

export function getPostAccountArticlesArticleIdResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountArticlesArticleIdResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.articles(params).resource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountArticlesArticleIdResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountArticlesArticleIdResourceMutationOptions<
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

export function getPutAccountArticlesArticleIdVersionsVersionIdIndexMutationKey() {
  return ['account', '/account/articles/{article_id}/versions/{version_id}/', 'PUT'] as const
}

export function getPutAccountArticlesArticleIdVersionsVersionIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdVersionsVersionIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .versions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleIdVersionsVersionIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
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
  const mutationDefaults = getPutAccountArticlesArticleIdVersionsVersionIdIndexMutationOptions<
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

export function getPutAccountArticlesArticleIdVersionsVersionIdUpdateThumbMutationKey() {
  return [
    'account',
    '/account/articles/{article_id}/versions/{version_id}/update_thumb',
    'PUT',
  ] as const
}

export function getPutAccountArticlesArticleIdVersionsVersionIdUpdateThumbMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountArticlesArticleIdVersionsVersionIdUpdateThumbMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .articles(params)
        .versions(params2)
        .update_thumb.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountArticlesArticleIdVersionsVersionIdUpdateThumb<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.account.articles>['versions']
              >['update_thumb']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.account.articles>['versions']
            >['update_thumb']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.account.articles>['versions']
            >['update_thumb']['put']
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
  const mutationDefaults =
    getPutAccountArticlesArticleIdVersionsVersionIdUpdateThumbMutationOptions<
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

export function getPostAccountAuthorsSearchMutationKey() {
  return ['account', '/account/authors/search', 'POST'] as const
}

export function getPostAccountAuthorsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.authors.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.authors.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.authors.search.post>[0]
      options?: Parameters<typeof client.account.authors.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountAuthorsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.authors.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountAuthorsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.authors.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.authors.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.authors.search.post>[0]
          options?: Parameters<typeof client.account.authors.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountAuthorsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountAuthorsAuthorIdQueryKey(
  params: Parameters<typeof client.account.authors>[0],
) {
  return ['account', '/account/authors/{author_id}', params] as const
}

export function getAccountAuthorsAuthorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.authors>[0],
  options?: Parameters<ReturnType<typeof client.account.authors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountAuthorsAuthorIdQueryKey>
  >({
    queryKey: getAccountAuthorsAuthorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .authors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountAuthorsAuthorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.authors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAuthorsAuthorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.authors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountAuthorsAuthorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountAuthorsAuthorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.authors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAuthorsAuthorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.authors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountAuthorsAuthorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountCategoriesQueryKey() {
  return ['account', '/account/categories'] as const
}

export function getAccountCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.account.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCategoriesQueryKey>
  >({
    queryKey: getAccountCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountCollectionsQueryKey(
  options?: Parameters<typeof client.account.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/collections', keyArgs] as const
}

export function getAccountCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.account.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCollectionsQueryKey>
  >({
    queryKey: getAccountCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountCollectionsMutationKey() {
  return ['account', '/account/collections', 'POST'] as const
}

export function getPostAccountCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.collections.post>[0]
      options?: Parameters<typeof client.account.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.collections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.collections.post>[0]
          options?: Parameters<typeof client.account.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountCollectionsSearchMutationKey() {
  return ['account', '/account/collections/search', 'POST'] as const
}

export function getPostAccountCollectionsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.collections.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.collections.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.collections.search.post>[0]
      options?: Parameters<typeof client.account.collections.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.collections.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.collections.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.collections.search.post>[0]
          options?: Parameters<typeof client.account.collections.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountCollectionsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}', params] as const
}

export function getAccountCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: Parameters<ReturnType<typeof client.account.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCollectionsCollectionIdQueryKey>
  >({
    queryKey: getAccountCollectionsCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountCollectionsCollectionIdMutationKey() {
  return ['account', '/account/collections/{collection_id}', 'PUT'] as const
}

export function getPutAccountCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountCollectionsCollectionIdMutationOptions<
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

export function getDeleteAccountCollectionsCollectionIdMutationKey() {
  return ['account', '/account/collections/{collection_id}', 'DELETE'] as const
}

export function getDeleteAccountCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountCollectionsCollectionIdMutationOptions<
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

export function getAccountCollectionsCollectionIdArticlesQueryKey(
  params: Parameters<typeof client.account.collections>[0],
  options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/collections/{collection_id}/articles', params, keyArgs] as const
}

export function getAccountCollectionsCollectionIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCollectionsCollectionIdArticlesQueryKey>
  >({
    queryKey: getAccountCollectionsCollectionIdArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .collections(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCollectionsCollectionIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountCollectionsCollectionIdArticlesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountCollectionsCollectionIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountCollectionsCollectionIdArticlesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountCollectionsCollectionIdArticlesMutationKey() {
  return ['account', '/account/collections/{collection_id}/articles', 'PUT'] as const
}

export function getPutAccountCollectionsCollectionIdArticlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountCollectionsCollectionIdArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).articles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountCollectionsCollectionIdArticlesMutationOptions<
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

export function getPostAccountCollectionsCollectionIdArticlesMutationKey() {
  return ['account', '/account/collections/{collection_id}/articles', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdArticlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountCollectionsCollectionIdArticlesMutationOptions<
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

export function getDeleteAccountCollectionsCollectionIdArticlesArticleIdMutationKey() {
  return [
    'account',
    '/account/collections/{collection_id}/articles/{article_id}',
    'DELETE',
  ] as const
}

export function getDeleteAccountCollectionsCollectionIdArticlesArticleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['articles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountCollectionsCollectionIdArticlesArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .articles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountCollectionsCollectionIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['articles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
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
  const mutationDefaults = getDeleteAccountCollectionsCollectionIdArticlesArticleIdMutationOptions<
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

export function getAccountCollectionsCollectionIdAuthorsQueryKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}/authors', params] as const
}

export function getAccountCollectionsCollectionIdAuthorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: Parameters<ReturnType<typeof client.account.collections>['authors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCollectionsCollectionIdAuthorsQueryKey>
  >({
    queryKey: getAccountCollectionsCollectionIdAuthorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .collections(params)
        .authors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCollectionsCollectionIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdAuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['authors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountCollectionsCollectionIdAuthorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountCollectionsCollectionIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdAuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['authors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountCollectionsCollectionIdAuthorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountCollectionsCollectionIdAuthorsMutationKey() {
  return ['account', '/account/collections/{collection_id}/authors', 'PUT'] as const
}

export function getPutAccountCollectionsCollectionIdAuthorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountCollectionsCollectionIdAuthorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).authors.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountCollectionsCollectionIdAuthorsMutationOptions<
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

export function getPostAccountCollectionsCollectionIdAuthorsMutationKey() {
  return ['account', '/account/collections/{collection_id}/authors', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdAuthorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdAuthorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).authors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountCollectionsCollectionIdAuthorsMutationOptions<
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

export function getDeleteAccountCollectionsCollectionIdAuthorsAuthorIdMutationKey() {
  return ['account', '/account/collections/{collection_id}/authors/{author_id}', 'DELETE'] as const
}

export function getDeleteAccountCollectionsCollectionIdAuthorsAuthorIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['authors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountCollectionsCollectionIdAuthorsAuthorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .authors(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountCollectionsCollectionIdAuthorsAuthorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['authors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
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
  const mutationDefaults = getDeleteAccountCollectionsCollectionIdAuthorsAuthorIdMutationOptions<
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

export function getAccountCollectionsCollectionIdCategoriesQueryKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}/categories', params] as const
}

export function getAccountCollectionsCollectionIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: Parameters<ReturnType<typeof client.account.collections>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCollectionsCollectionIdCategoriesQueryKey>
  >({
    queryKey: getAccountCollectionsCollectionIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .collections(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCollectionsCollectionIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountCollectionsCollectionIdCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountCollectionsCollectionIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountCollectionsCollectionIdCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountCollectionsCollectionIdCategoriesMutationKey() {
  return ['account', '/account/collections/{collection_id}/categories', 'PUT'] as const
}

export function getPutAccountCollectionsCollectionIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountCollectionsCollectionIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.account.collections>['categories']['put']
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
  const mutationDefaults = getPutAccountCollectionsCollectionIdCategoriesMutationOptions<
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

export function getPostAccountCollectionsCollectionIdCategoriesMutationKey() {
  return ['account', '/account/collections/{collection_id}/categories', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.account.collections>['categories']['post']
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
  const mutationDefaults = getPostAccountCollectionsCollectionIdCategoriesMutationOptions<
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

export function getDeleteAccountCollectionsCollectionIdCategoriesCategoryIdMutationKey() {
  return [
    'account',
    '/account/collections/{collection_id}/categories/{category_id}',
    'DELETE',
  ] as const
}

export function getDeleteAccountCollectionsCollectionIdCategoriesCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['categories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountCollectionsCollectionIdCategoriesCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .categories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountCollectionsCollectionIdCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['categories']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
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
  const mutationDefaults =
    getDeleteAccountCollectionsCollectionIdCategoriesCategoryIdMutationOptions<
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

export function getAccountCollectionsCollectionIdPrivateLinksQueryKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}/private_links', params] as const
}

export function getAccountCollectionsCollectionIdPrivateLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: Parameters<ReturnType<typeof client.account.collections>['private_links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCollectionsCollectionIdPrivateLinksQueryKey>
  >({
    queryKey: getAccountCollectionsCollectionIdPrivateLinksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .collections(params)
        .private_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCollectionsCollectionIdPrivateLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdPrivateLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['private_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountCollectionsCollectionIdPrivateLinksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountCollectionsCollectionIdPrivateLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCollectionsCollectionIdPrivateLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['private_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountCollectionsCollectionIdPrivateLinksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountCollectionsCollectionIdPrivateLinksMutationKey() {
  return ['account', '/account/collections/{collection_id}/private_links', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdPrivateLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['private_links']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.account.collections>['private_links']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdPrivateLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .private_links.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.account.collections>['private_links']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.account.collections>['private_links']['post']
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
  const mutationDefaults = getPostAccountCollectionsCollectionIdPrivateLinksMutationOptions<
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

export function getPutAccountCollectionsCollectionIdPrivateLinksLinkIdMutationKey() {
  return ['account', '/account/collections/{collection_id}/private_links/{link_id}', 'PUT'] as const
}

export function getPutAccountCollectionsCollectionIdPrivateLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountCollectionsCollectionIdPrivateLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .private_links(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountCollectionsCollectionIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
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
  const mutationDefaults = getPutAccountCollectionsCollectionIdPrivateLinksLinkIdMutationOptions<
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

export function getDeleteAccountCollectionsCollectionIdPrivateLinksLinkIdMutationKey() {
  return [
    'account',
    '/account/collections/{collection_id}/private_links/{link_id}',
    'DELETE',
  ] as const
}

export function getDeleteAccountCollectionsCollectionIdPrivateLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountCollectionsCollectionIdPrivateLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .private_links(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountCollectionsCollectionIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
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
  const mutationDefaults = getDeleteAccountCollectionsCollectionIdPrivateLinksLinkIdMutationOptions<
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

export function getPostAccountCollectionsCollectionIdPublishMutationKey() {
  return ['account', '/account/collections/{collection_id}/publish', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountCollectionsCollectionIdPublishMutationOptions<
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

export function getPostAccountCollectionsCollectionIdReserveDoiMutationKey() {
  return ['account', '/account/collections/{collection_id}/reserve_doi', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdReserveDoiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.collections>['reserve_doi']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['reserve_doi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdReserveDoiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .reserve_doi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdReserveDoi<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.collections>['reserve_doi']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.account.collections>['reserve_doi']['post']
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
  const mutationDefaults = getPostAccountCollectionsCollectionIdReserveDoiMutationOptions<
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

export function getPostAccountCollectionsCollectionIdReserveHandleMutationKey() {
  return ['account', '/account/collections/{collection_id}/reserve_handle', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdReserveHandleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.collections>['reserve_handle']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.account.collections>['reserve_handle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdReserveHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .collections(params)
        .reserve_handle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdReserveHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.account.collections>['reserve_handle']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.account.collections>['reserve_handle']['post']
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
  const mutationDefaults = getPostAccountCollectionsCollectionIdReserveHandleMutationOptions<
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

export function getPostAccountCollectionsCollectionIdResourceMutationKey() {
  return ['account', '/account/collections/{collection_id}/resource', 'POST'] as const
}

export function getPostAccountCollectionsCollectionIdResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCollectionsCollectionIdResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.collections(params).resource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCollectionsCollectionIdResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountCollectionsCollectionIdResourceMutationOptions<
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

export function getPostAccountFundingSearchMutationKey() {
  return ['account', '/account/funding/search', 'POST'] as const
}

export function getPostAccountFundingSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.funding.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.funding.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.funding.search.post>[0]
      options?: Parameters<typeof client.account.funding.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountFundingSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.funding.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountFundingSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.funding.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.funding.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.funding.search.post>[0]
          options?: Parameters<typeof client.account.funding.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountFundingSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountInstitutionQueryKey() {
  return ['account', '/account/institution'] as const
}

export function getAccountInstitutionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.get>>['error'], null>,
>(options?: Parameters<typeof client.account.institution.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.institution.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionQueryKey>
  >({
    queryKey: getAccountInstitutionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitution<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountInstitutionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountInstitution<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountInstitutionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountInstitutionAccountsQueryKey(
  options?: Parameters<typeof client.account.institution.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/accounts', keyArgs] as const
}

export function getAccountInstitutionAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.institution.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionAccountsQueryKey>
  >({
    queryKey: getAccountInstitutionAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountInstitutionAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountInstitutionAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountInstitutionAccountsMutationKey() {
  return ['account', '/account/institution/accounts', 'POST'] as const
}

export function getPostAccountInstitutionAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.institution.accounts.post>[0]
      options?: Parameters<typeof client.account.institution.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountInstitutionAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.institution.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountInstitutionAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.institution.accounts.post>[0]
          options?: Parameters<typeof client.account.institution.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountInstitutionAccountsMutationOptions<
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

export function getPostAccountInstitutionAccountsSearchMutationKey() {
  return ['account', '/account/institution/accounts/search', 'POST'] as const
}

export function getPostAccountInstitutionAccountsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.institution.accounts.search.post>[0]
      options?: Parameters<typeof client.account.institution.accounts.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountInstitutionAccountsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.institution.accounts.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountInstitutionAccountsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.institution.accounts.search.post>[0]
          options?: Parameters<typeof client.account.institution.accounts.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountInstitutionAccountsSearchMutationOptions<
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

export function getPutAccountInstitutionAccountsAccountIdMutationKey() {
  return ['account', '/account/institution/accounts/{account_id}', 'PUT'] as const
}

export function getPutAccountInstitutionAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.institution.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountInstitutionAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.institution.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountInstitutionAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.institution.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountInstitutionAccountsAccountIdMutationOptions<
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

export function getAccountInstitutionArticlesQueryKey(
  options?: Parameters<typeof client.account.institution.articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/articles', keyArgs] as const
}

export function getAccountInstitutionArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.institution.articles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.articles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionArticlesQueryKey>
  >({
    queryKey: getAccountInstitutionArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.articles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountInstitutionArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.articles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountInstitutionArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountInstitutionCustomFieldsQueryKey(
  options?: Parameters<typeof client.account.institution.custom_fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/custom_fields', keyArgs] as const
}

export function getAccountInstitutionCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.institution.custom_fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionCustomFieldsQueryKey>
  >({
    queryKey: getAccountInstitutionCustomFieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.custom_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionCustomFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.custom_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInstitutionCustomFieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionCustomFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.custom_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInstitutionCustomFieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountInstitutionCustomFieldsCustomFieldIdItemsUploadMutationKey() {
  return [
    'account',
    '/account/institution/custom_fields/{custom_field_id}/items/upload',
    'POST',
  ] as const
}

export function getPostAccountInstitutionCustomFieldsCustomFieldIdItemsUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.institution.custom_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountInstitutionCustomFieldsCustomFieldIdItemsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.institution
        .custom_fields(params)
        .items.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountInstitutionCustomFieldsCustomFieldIdItemsUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.institution.custom_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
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
  const mutationDefaults =
    getPostAccountInstitutionCustomFieldsCustomFieldIdItemsUploadMutationOptions<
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

export function getAccountInstitutionEmbargoOptionsQueryKey() {
  return ['account', '/account/institution/embargo_options'] as const
}

export function getAccountInstitutionEmbargoOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.institution.embargo_options.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionEmbargoOptionsQueryKey>
  >({
    queryKey: getAccountInstitutionEmbargoOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.embargo_options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionEmbargoOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionEmbargoOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.embargo_options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInstitutionEmbargoOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionEmbargoOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionEmbargoOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.embargo_options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInstitutionEmbargoOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountInstitutionGroupsQueryKey() {
  return ['account', '/account/institution/groups'] as const
}

export function getAccountInstitutionGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.institution.groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionGroupsQueryKey>
  >({
    queryKey: getAccountInstitutionGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountInstitutionGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountInstitutionGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey(
  params: Parameters<typeof client.account.institution.groups>[0],
) {
  return ['account', '/account/institution/groups/{group_id}/embargo_options', params] as const
}

export function getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.groups>[0],
  options?: Parameters<
    ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey>
  >({
    queryKey: getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution
        .groups(params)
        .embargo_options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionGroupsGroupIdEmbargoOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionGroupsGroupIdEmbargoOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountInstitutionReviewCurationIdQueryKey(
  params: Parameters<typeof client.account.institution.review>[0],
) {
  return ['account', '/account/institution/review/{curation_id}', params] as const
}

export function getAccountInstitutionReviewCurationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: Parameters<ReturnType<typeof client.account.institution.review>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionReviewCurationIdQueryKey>
  >({
    queryKey: getAccountInstitutionReviewCurationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution
        .review(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionReviewCurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionReviewCurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.review>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInstitutionReviewCurationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionReviewCurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionReviewCurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.review>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInstitutionReviewCurationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountInstitutionReviewCurationIdCommentsQueryKey(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/review/{curation_id}/comments', params, keyArgs] as const
}

export function getAccountInstitutionReviewCurationIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionReviewCurationIdCommentsQueryKey>
  >({
    queryKey: getAccountInstitutionReviewCurationIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution
        .review(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionReviewCurationIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionReviewCurationIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInstitutionReviewCurationIdCommentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionReviewCurationIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionReviewCurationIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInstitutionReviewCurationIdCommentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountInstitutionReviewCurationIdCommentsMutationKey() {
  return ['account', '/account/institution/review/{curation_id}/comments', 'POST'] as const
}

export function getPostAccountInstitutionReviewCurationIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.institution.review>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.institution.review>['comments']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.account.institution.review>['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountInstitutionReviewCurationIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.institution
        .review(params)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountInstitutionReviewCurationIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.account.institution.review>['comments']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.account.institution.review>['comments']['post']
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
  const mutationDefaults = getPostAccountInstitutionReviewCurationIdCommentsMutationOptions<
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

export function getAccountInstitutionReviewsQueryKey(
  options?: Parameters<typeof client.account.institution.reviews.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/reviews', keyArgs] as const
}

export function getAccountInstitutionReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.institution.reviews.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionReviewsQueryKey>
  >({
    queryKey: getAccountInstitutionReviewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.reviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionReviews<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountInstitutionReviewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionReviews<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountInstitutionReviewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountInstitutionRolesQueryKey() {
  return ['account', '/account/institution/roles'] as const
}

export function getAccountInstitutionRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.account.institution.roles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.roles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionRolesQueryKey>
  >({
    queryKey: getAccountInstitutionRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountInstitutionRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.institution.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountInstitutionRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountInstitutionRolesAccountIdQueryKey(
  params: Parameters<typeof client.account.institution.roles>[0],
) {
  return ['account', '/account/institution/roles/{account_id}', params] as const
}

export function getAccountInstitutionRolesAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  options?: Parameters<ReturnType<typeof client.account.institution.roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionRolesAccountIdQueryKey>
  >({
    queryKey: getAccountInstitutionRolesAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionRolesAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionRolesAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInstitutionRolesAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionRolesAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionRolesAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInstitutionRolesAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountInstitutionRolesAccountIdMutationKey() {
  return ['account', '/account/institution/roles/{account_id}', 'POST'] as const
}

export function getPostAccountInstitutionRolesAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.institution.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountInstitutionRolesAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.institution.roles(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountInstitutionRolesAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountInstitutionRolesAccountIdMutationOptions<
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

export function getDeleteAccountInstitutionRolesAccountIdGroupIdRoleIdMutationKey() {
  return [
    'account',
    '/account/institution/roles/{account_id}/{group_id}/{role_id}',
    'DELETE',
  ] as const
}

export function getDeleteAccountInstitutionRolesAccountIdGroupIdRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  params2: Parameters<ReturnType<typeof client.account.institution.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.account.institution.roles>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountInstitutionRolesAccountIdGroupIdRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.institution
        .roles(params)(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountInstitutionRolesAccountIdGroupIdRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  params2: Parameters<ReturnType<typeof client.account.institution.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.account.institution.roles>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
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
  const mutationDefaults = getDeleteAccountInstitutionRolesAccountIdGroupIdRoleIdMutationOptions<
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

export function getAccountInstitutionUsersAccountIdQueryKey(
  params: Parameters<typeof client.account.institution.users>[0],
) {
  return ['account', '/account/institution/users/{account_id}', params] as const
}

export function getAccountInstitutionUsersAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.users>[0],
  options?: Parameters<ReturnType<typeof client.account.institution.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInstitutionUsersAccountIdQueryKey>
  >({
    queryKey: getAccountInstitutionUsersAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.institution
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInstitutionUsersAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionUsersAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInstitutionUsersAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInstitutionUsersAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInstitutionUsersAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInstitutionUsersAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountLicensesQueryKey() {
  return ['account', '/account/licenses'] as const
}

export function getAccountLicensesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.account.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountLicensesQueryKey>
  >({
    queryKey: getAccountLicensesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountProjectsQueryKey(
  options?: Parameters<typeof client.account.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/projects', keyArgs] as const
}

export function getAccountProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.account.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsQueryKey>
  >({
    queryKey: getAccountProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjects<
  TData = Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProjects<
  TData = Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountProjectsMutationKey() {
  return ['account', '/account/projects', 'POST'] as const
}

export function getPostAccountProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.projects.post>[0]
      options?: Parameters<typeof client.account.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.projects.post>[0]
          options?: Parameters<typeof client.account.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountProjectsSearchMutationKey() {
  return ['account', '/account/projects/search', 'POST'] as const
}

export function getPostAccountProjectsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.projects.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.projects.search.post>[0]
      options?: Parameters<typeof client.account.projects.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProjectsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProjectsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.projects.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.projects.search.post>[0]
          options?: Parameters<typeof client.account.projects.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountProjectsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountProjectsProjectIdQueryKey(
  params: Parameters<typeof client.account.projects>[0],
) {
  return ['account', '/account/projects/{project_id}', params] as const
}

export function getAccountProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: Parameters<ReturnType<typeof client.account.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountProjectsProjectIdMutationKey() {
  return ['account', '/account/projects/{project_id}', 'PUT'] as const
}

export function getPutAccountProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.projects>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.projects>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountProjectsProjectIdMutationKey() {
  return ['account', '/account/projects/{project_id}', 'DELETE'] as const
}

export function getDeleteAccountProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountProjectsProjectIdMutationOptions<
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

export function getAccountProjectsProjectIdArticlesQueryKey(
  params: Parameters<typeof client.account.projects>[0],
) {
  return ['account', '/account/projects/{project_id}/articles', params] as const
}

export function getAccountProjectsProjectIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: Parameters<ReturnType<typeof client.account.projects>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdArticlesQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdArticlesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProjectsProjectIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountProjectsProjectIdArticlesMutationKey() {
  return ['account', '/account/projects/{project_id}/articles', 'POST'] as const
}

export function getPostAccountProjectsProjectIdArticlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProjectsProjectIdArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects(params).articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProjectsProjectIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountProjectsProjectIdArticlesMutationOptions<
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

export function getAccountProjectsProjectIdArticlesArticleIdQueryKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}',
    params,
    params2,
  ] as const
}

export function getAccountProjectsProjectIdArticlesArticleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdArticlesArticleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .articles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectIdArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdArticlesArticleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProjectsProjectIdArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdArticlesArticleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountProjectsProjectIdArticlesArticleIdMutationKey() {
  return ['account', '/account/projects/{project_id}/articles/{article_id}', 'DELETE'] as const
}

export function getDeleteAccountProjectsProjectIdArticlesArticleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountProjectsProjectIdArticlesArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .projects(params)
        .articles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountProjectsProjectIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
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
  const mutationDefaults = getDeleteAccountProjectsProjectIdArticlesArticleIdMutationOptions<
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

export function getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}/files',
    params,
    params2,
  ] as const
}

export function getAccountProjectsProjectIdArticlesArticleIdFilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .articles(params2)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectIdArticlesArticleIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdArticlesArticleIdFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProjectsProjectIdArticlesArticleIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdArticlesArticleIdFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}/files/{file_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .articles(params2)
        .files(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectIdArticlesArticleIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(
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

export function useSuspenseAccountProjectsProjectIdArticlesArticleIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(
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

export function getAccountProjectsProjectIdCollaboratorsQueryKey(
  params: Parameters<typeof client.account.projects>[0],
) {
  return ['account', '/account/projects/{project_id}/collaborators', params] as const
}

export function getAccountProjectsProjectIdCollaboratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdCollaboratorsQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdCollaboratorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .collaborators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectIdCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdCollaboratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProjectsProjectIdCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdCollaboratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountProjectsProjectIdCollaboratorsMutationKey() {
  return ['account', '/account/projects/{project_id}/collaborators', 'POST'] as const
}

export function getPostAccountProjectsProjectIdCollaboratorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProjectsProjectIdCollaboratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .projects(params)
        .collaborators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProjectsProjectIdCollaborators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.account.projects>['collaborators']['post']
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
  const mutationDefaults = getPostAccountProjectsProjectIdCollaboratorsMutationOptions<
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

export function getDeleteAccountProjectsProjectIdCollaboratorsUserIdMutationKey() {
  return ['account', '/account/projects/{project_id}/collaborators/{user_id}', 'DELETE'] as const
}

export function getDeleteAccountProjectsProjectIdCollaboratorsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['collaborators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountProjectsProjectIdCollaboratorsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .projects(params)
        .collaborators(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountProjectsProjectIdCollaboratorsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['collaborators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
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
  const mutationDefaults = getDeleteAccountProjectsProjectIdCollaboratorsUserIdMutationOptions<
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

export function getPostAccountProjectsProjectIdLeaveMutationKey() {
  return ['account', '/account/projects/{project_id}/leave', 'POST'] as const
}

export function getPostAccountProjectsProjectIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProjectsProjectIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects(params).leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProjectsProjectIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountProjectsProjectIdLeaveMutationOptions<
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

export function getAccountProjectsProjectIdNotesQueryKey(
  params: Parameters<typeof client.account.projects>[0],
  options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/projects/{project_id}/notes', params, keyArgs] as const
}

export function getAccountProjectsProjectIdNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdNotesQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdNotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProjectsProjectIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdNotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountProjectsProjectIdNotesMutationKey() {
  return ['account', '/account/projects/{project_id}/notes', 'POST'] as const
}

export function getPostAccountProjectsProjectIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProjectsProjectIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects(params).notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProjectsProjectIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountProjectsProjectIdNotesMutationOptions<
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

export function getAccountProjectsProjectIdNotesNoteIdQueryKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
) {
  return ['account', '/account/projects/{project_id}/notes/{note_id}', params, params2] as const
}

export function getAccountProjectsProjectIdNotesNoteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProjectsProjectIdNotesNoteIdQueryKey>
  >({
    queryKey: getAccountProjectsProjectIdNotesNoteIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .projects(params)
        .notes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProjectsProjectIdNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdNotesNoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProjectsProjectIdNotesNoteIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProjectsProjectIdNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProjectsProjectIdNotesNoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProjectsProjectIdNotesNoteIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountProjectsProjectIdNotesNoteIdMutationKey() {
  return ['account', '/account/projects/{project_id}/notes/{note_id}', 'PUT'] as const
}

export function getPutAccountProjectsProjectIdNotesNoteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountProjectsProjectIdNotesNoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .projects(params)
        .notes(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']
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
  const mutationDefaults = getPutAccountProjectsProjectIdNotesNoteIdMutationOptions<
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

export function getDeleteAccountProjectsProjectIdNotesNoteIdMutationKey() {
  return ['account', '/account/projects/{project_id}/notes/{note_id}', 'DELETE'] as const
}

export function getDeleteAccountProjectsProjectIdNotesNoteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountProjectsProjectIdNotesNoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .projects(params)
        .notes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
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
  const mutationDefaults = getDeleteAccountProjectsProjectIdNotesNoteIdMutationOptions<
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

export function getPostAccountProjectsProjectIdPublishMutationKey() {
  return ['account', '/account/projects/{project_id}/publish', 'POST'] as const
}

export function getPostAccountProjectsProjectIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProjectsProjectIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.projects(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProjectsProjectIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountProjectsProjectIdPublishMutationOptions<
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

export function getArticlesQueryKey(options?: Parameters<typeof client.articles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles', keyArgs] as const
}

export function getArticlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(options?: Parameters<typeof client.articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesQueryKey>
  >({
    queryKey: getArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostArticlesSearchMutationKey() {
  return ['articles', '/articles/search', 'POST'] as const
}

export function getPostArticlesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.articles.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.articles.search.post>[0]
      options?: Parameters<typeof client.articles.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArticlesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.articles.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.articles.search.post>[0]
          options?: Parameters<typeof client.articles.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostArticlesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getArticlesArticleIdQueryKey(params: Parameters<typeof client.articles>[0]) {
  return ['articles', '/articles/{article_id}', params] as const
}

export function getArticlesArticleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: Parameters<ReturnType<typeof client.articles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdQueryKey>
  >({
    queryKey: getArticlesArticleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesArticleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesArticleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getArticlesArticleIdFilesQueryKey(params: Parameters<typeof client.articles>[0]) {
  return ['articles', '/articles/{article_id}/files', params] as const
}

export function getArticlesArticleIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: Parameters<ReturnType<typeof client.articles>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdFilesQueryKey>
  >({
    queryKey: getArticlesArticleIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getArticlesArticleIdFilesFileIdQueryKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['files']>[0],
) {
  return ['articles', '/articles/{article_id}/files/{file_id}', params, params2] as const
}

export function getArticlesArticleIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdFilesFileIdQueryKey>
  >({
    queryKey: getArticlesArticleIdFilesFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsQueryKey(
  params: Parameters<typeof client.articles>[0],
) {
  return ['articles', '/articles/{article_id}/versions', params] as const
}

export function getArticlesArticleIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
  >({
    queryKey: getArticlesArticleIdVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsVNumberQueryKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
) {
  return ['articles', '/articles/{article_id}/versions/{v_number}', params, params2] as const
}

export function getArticlesArticleIdVersionsVNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdVersionsVNumberQueryKey>
  >({
    queryKey: getArticlesArticleIdVersionsVNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdVersionsVNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsVNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdVersionsVNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdVersionsVNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsVNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdVersionsVNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsVNumberConfidentialityQueryKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
) {
  return [
    'articles',
    '/articles/{article_id}/versions/{v_number}/confidentiality',
    params,
    params2,
  ] as const
}

export function getArticlesArticleIdVersionsVNumberConfidentialityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdVersionsVNumberConfidentialityQueryKey>
  >({
    queryKey: getArticlesArticleIdVersionsVNumberConfidentialityQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .versions(params2)
        .confidentiality.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdVersionsVNumberConfidentiality<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsVNumberConfidentialityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdVersionsVNumberConfidentialityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdVersionsVNumberConfidentiality<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsVNumberConfidentialityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdVersionsVNumberConfidentialityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsVNumberEmbargoQueryKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
) {
  return [
    'articles',
    '/articles/{article_id}/versions/{v_number}/embargo',
    params,
    params2,
  ] as const
}

export function getArticlesArticleIdVersionsVNumberEmbargoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdVersionsVNumberEmbargoQueryKey>
  >({
    queryKey: getArticlesArticleIdVersionsVNumberEmbargoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .versions(params2)
        .embargo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdVersionsVNumberEmbargo<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsVNumberEmbargoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdVersionsVNumberEmbargoQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdVersionsVNumberEmbargo<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsVNumberEmbargoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdVersionsVNumberEmbargoQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCategoriesQueryKey() {
  return ['categories', '/categories'] as const
}

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCollectionsSearchMutationKey() {
  return ['collections', '/collections/search', 'POST'] as const
}

export function getPostCollectionsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.search.post>[0]
      options?: Parameters<typeof client.collections.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.collections.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.collections.search.post>[0]
          options?: Parameters<typeof client.collections.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}', params] as const
}

export function getCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdArticlesQueryKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection_id}/articles', params, keyArgs] as const
}

export function getCollectionsCollectionIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdArticlesQueryKey>
  >({
    queryKey: getCollectionsCollectionIdArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdVersionsQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}/versions', params] as const
}

export function getCollectionsCollectionIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdVersionsQueryKey>
  >({
    queryKey: getCollectionsCollectionIdVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdVersionsVersionIdQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['versions']>[0],
) {
  return [
    'collections',
    '/collections/{collection_id}/versions/{version_id}',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdVersionsVersionIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdVersionsVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionIdVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFileDownloadFileIdQueryKey(params: Parameters<typeof client.file.download>[0]) {
  return ['file', '/file/download/{file_id}', params] as const
}

export function getFileDownloadFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file.download>[0],
  options?: Parameters<ReturnType<typeof client.file.download>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileDownloadFileIdQueryKey>
  >({
    queryKey: getFileDownloadFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.file
        .download(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFileDownloadFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file.download>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileDownloadFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file.download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFileDownloadFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFileDownloadFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file.download>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileDownloadFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file.download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFileDownloadFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInstitutionHrfeedUploadMutationKey() {
  return ['institution', '/institution/hrfeed/upload', 'POST'] as const
}

export function getPostInstitutionHrfeedUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.institution.hrfeed.upload.post>[0]
      options?: Parameters<typeof client.institution.hrfeed.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstitutionHrfeedUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.institution.hrfeed.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstitutionHrfeedUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.institution.hrfeed.upload.post>[0]
          options?: Parameters<typeof client.institution.hrfeed.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInstitutionHrfeedUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstitutionsInstitutionStringIdArticlesFilterByQueryKey(
  params: Parameters<typeof client.institutions>[0],
  options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'institutions',
    '/institutions/{institution_string_id}/articles/filter-by',
    params,
    keyArgs,
  ] as const
}

export function getInstitutionsInstitutionStringIdArticlesFilterByQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstitutionsInstitutionStringIdArticlesFilterByQueryKey>
  >({
    queryKey: getInstitutionsInstitutionStringIdArticlesFilterByQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .institutions(params)
        .articles['filter-by'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstitutionsInstitutionStringIdArticlesFilterBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionStringIdArticlesFilterByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInstitutionsInstitutionStringIdArticlesFilterByQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstitutionsInstitutionStringIdArticlesFilterBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionStringIdArticlesFilterByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInstitutionsInstitutionStringIdArticlesFilterByQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getItemTypesQueryKey(options?: Parameters<typeof client.item_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item_types', '/item_types', keyArgs] as const
}

export function getItemTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item_types.get>>['error'], null>,
>(options?: Parameters<typeof client.item_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemTypesQueryKey>
  >({
    queryKey: getItemTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.item_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItemTypes<
  TData = Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemTypes<
  TData = Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLicensesQueryKey() {
  return ['licenses', '/licenses'] as const
}

export function getLicensesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicensesQueryKey>
  >({
    queryKey: getLicensesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsSearchMutationKey() {
  return ['projects', '/projects/search', 'POST'] as const
}

export function getPostProjectsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.search.post>[0]
      options?: Parameters<typeof client.projects.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.search.post>[0]
          options?: Parameters<typeof client.projects.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_id}', params] as const
}

export function getProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdQueryKey>
  >({
    queryKey: getProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsProjectIdArticlesQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_id}/articles', params] as const
}

export function getProjectsProjectIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdArticlesQueryKey>
  >({
    queryKey: getProjectsProjectIdArticlesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
