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

export function getAccountQueryOptions(options?: Parameters<typeof client.account.get>[0]) {
  return {
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.get({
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

export function getAccountArticlesQueryKey(
  options?: Parameters<typeof client.account.articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/articles', keyArgs] as const
}

export function getAccountArticlesQueryOptions(
  options?: Parameters<typeof client.account.articles.get>[0],
) {
  return {
    queryKey: getAccountArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountArticles<
  TData = Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.articles.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.articles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.articles.post>[0]
            options?: Parameters<typeof client.account.articles.post>[1]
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

export function getAccountArticlesExportQueryOptions(
  options?: Parameters<typeof client.account.articles.export.get>[0],
) {
  return {
    queryKey: getAccountArticlesExportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.articles.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.articles.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.articles.export.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountArticlesExportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.articles.export.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
) {
  return ['account', '/account/articles/{article_id}', toValue(params)] as const
}

export function getAccountArticlesArticleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.articles>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account.articles(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account.articles(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
) {
  return ['account', '/account/articles/{article_id}/authors', toValue(params)] as const
}

export function getAccountArticlesArticleIdAuthorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.articles>['authors']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdAuthorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .authors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdAuthorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdAuthorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .authors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .authors.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .authors.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['authors']>[0]>,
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
        .articles(toValue(params))
        .authors(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['authors']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
) {
  return ['account', '/account/articles/{article_id}/categories', toValue(params)] as const
}

export function getAccountArticlesArticleIdCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.articles>['categories']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdCategoriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdCategoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdCategoriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .categories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .categories.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .categories.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['categories']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.articles>['categories']>[0]
  >,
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
        .articles(toValue(params))
        .categories(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.articles>['categories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
) {
  return ['account', '/account/articles/{article_id}/confidentiality', toValue(params)] as const
}

export function getAccountArticlesArticleIdConfidentialityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdConfidentialityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .confidentiality.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdConfidentialityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdConfidentialityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .confidentiality.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
        .articles(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.account.articles>['confidentiality']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['confidentiality']['put']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
        .articles(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
) {
  return ['account', '/account/articles/{article_id}/embargo', toValue(params)] as const
}

export function getAccountArticlesArticleIdEmbargoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdEmbargoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .embargo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdEmbargoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdEmbargoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .embargo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .embargo.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .embargo.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
) {
  return ['account', '/account/articles/{article_id}/files', toValue(params)] as const
}

export function getAccountArticlesArticleIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.articles>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .files.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['files']>[0]>,
) {
  return [
    'account',
    '/account/articles/{article_id}/files/{file_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountArticlesArticleIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdFilesFileIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdFilesFileIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['files']>[0]>,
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
        .articles(toValue(params))
        .files(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['files']>[0]>,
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
        .articles(toValue(params))
        .files(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
) {
  return ['account', '/account/articles/{article_id}/private_links', toValue(params)] as const
}

export function getAccountArticlesArticleIdPrivateLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountArticlesArticleIdPrivateLinksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .articles(toValue(params))
        .private_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountArticlesArticleIdPrivateLinksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountArticlesArticleIdPrivateLinksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .articles(toValue(params))
          .private_links.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
        .articles(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.articles>['private_links']>[0]
  >,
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
        .articles(toValue(params))
        .private_links(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.articles>['private_links']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.articles>['private_links']>[0]
  >,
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
        .articles(toValue(params))
        .private_links(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.articles>['private_links']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .publish.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .reserve_doi.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['reserve_doi']['post']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
        .articles(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.account.articles>['reserve_handle']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['reserve_handle']['post']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>) {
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
      const { data, error } = await client.account
        .articles(toValue(params))
        .resource.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['versions']>[0]>,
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
        .articles(toValue(params))
        .versions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['versions']>[0]>,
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
        .articles(toValue(params))
        .versions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.articles>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.authors>[0]>,
) {
  return ['account', '/account/authors/{author_id}', toValue(params)] as const
}

export function getAccountAuthorsAuthorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.authors>[0]>,
  options?: Parameters<ReturnType<typeof client.account.authors>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountAuthorsAuthorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .authors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.authors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountAuthorsAuthorIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountAuthorsAuthorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .authors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountCategoriesQueryKey() {
  return ['account', '/account/categories'] as const
}

export function getAccountCategoriesQueryOptions(
  options?: Parameters<typeof client.account.categories.get>[0],
) {
  return {
    queryKey: getAccountCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.categories.get({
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

export function getAccountCollectionsQueryKey(
  options?: Parameters<typeof client.account.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/collections', keyArgs] as const
}

export function getAccountCollectionsQueryOptions(
  options?: Parameters<typeof client.account.collections.get>[0],
) {
  return {
    queryKey: getAccountCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.collections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.collections.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
) {
  return ['account', '/account/collections/{collection_id}', toValue(params)] as const
}

export function getAccountCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.account.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountCollectionsCollectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountCollectionsCollectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account.collections(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'account',
    '/account/collections/{collection_id}/articles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountCollectionsCollectionIdArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountCollectionsCollectionIdArticlesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .collections(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountCollectionsCollectionIdArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountCollectionsCollectionIdArticlesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .collections(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .articles.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['articles']['put']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .articles.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['articles']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['articles']>[0]
  >,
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
        .collections(toValue(params))
        .articles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['articles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
) {
  return ['account', '/account/collections/{collection_id}/authors', toValue(params)] as const
}

export function getAccountCollectionsCollectionIdAuthorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.account.collections>['authors']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountCollectionsCollectionIdAuthorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .collections(toValue(params))
        .authors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountCollectionsCollectionIdAuthorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountCollectionsCollectionIdAuthorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .collections(toValue(params))
          .authors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .authors.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .authors.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['authors']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['authors']>[0]
  >,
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
        .collections(toValue(params))
        .authors(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['authors']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
) {
  return ['account', '/account/collections/{collection_id}/categories', toValue(params)] as const
}

export function getAccountCollectionsCollectionIdCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.account.collections>['categories']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountCollectionsCollectionIdCategoriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .collections(toValue(params))
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountCollectionsCollectionIdCategoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountCollectionsCollectionIdCategoriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .collections(toValue(params))
          .categories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .categories.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
        .collections(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['categories']>[0]
  >,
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
        .collections(toValue(params))
        .categories(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['categories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
) {
  return ['account', '/account/collections/{collection_id}/private_links', toValue(params)] as const
}

export function getAccountCollectionsCollectionIdPrivateLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.account.collections>['private_links']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountCollectionsCollectionIdPrivateLinksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .collections(toValue(params))
        .private_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountCollectionsCollectionIdPrivateLinksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountCollectionsCollectionIdPrivateLinksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .collections(toValue(params))
          .private_links.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
        .collections(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['private_links']>[0]
  >,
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
        .collections(toValue(params))
        .private_links(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['private_links']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['private_links']>[0]
  >,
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
        .collections(toValue(params))
        .private_links(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.collections>['private_links']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .publish.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['publish']['post']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
        .collections(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.account.collections>['reserve_doi']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['reserve_doi']['post']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
        .collections(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>) {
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
      const { data, error } = await client.account
        .collections(toValue(params))
        .resource.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['resource']['post']
            >[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountInstitutionQueryOptions(
  options?: Parameters<typeof client.account.institution.get>[0],
) {
  return {
    queryKey: getAccountInstitutionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInstitutionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.get({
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

export function getAccountInstitutionAccountsQueryKey(
  options?: Parameters<typeof client.account.institution.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/accounts', keyArgs] as const
}

export function getAccountInstitutionAccountsQueryOptions(
  options?: Parameters<typeof client.account.institution.accounts.get>[0],
) {
  return {
    queryKey: getAccountInstitutionAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInstitutionAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.accounts.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.institution.accounts>[0]>) {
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
      const { data, error } = await client.account.institution
        .accounts(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountInstitutionArticlesQueryOptions(
  options?: Parameters<typeof client.account.institution.articles.get>[0],
) {
  return {
    queryKey: getAccountInstitutionArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.articles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.articles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInstitutionArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.articles.get({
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

export function getAccountInstitutionCustomFieldsQueryKey(
  options?: Parameters<typeof client.account.institution.custom_fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/custom_fields', keyArgs] as const
}

export function getAccountInstitutionCustomFieldsQueryOptions(
  options?: Parameters<typeof client.account.institution.custom_fields.get>[0],
) {
  return {
    queryKey: getAccountInstitutionCustomFieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.custom_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAccountInstitutionCustomFieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.custom_fields.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.institution.custom_fields>[0]>) {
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
        .custom_fields(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.custom_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.account.institution.custom_fields
                >['items']['upload']['post']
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
        { mutationFn?: unknown }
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

export function getAccountInstitutionEmbargoOptionsQueryOptions(
  options?: Parameters<typeof client.account.institution.embargo_options.get>[0],
) {
  return {
    queryKey: getAccountInstitutionEmbargoOptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.embargo_options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionEmbargoOptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAccountInstitutionEmbargoOptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.embargo_options.get({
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

export function getAccountInstitutionGroupsQueryKey() {
  return ['account', '/account/institution/groups'] as const
}

export function getAccountInstitutionGroupsQueryOptions(
  options?: Parameters<typeof client.account.institution.groups.get>[0],
) {
  return {
    queryKey: getAccountInstitutionGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInstitutionGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.groups.get({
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

export function getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.groups>[0]>,
) {
  return [
    'account',
    '/account/institution/groups/{group_id}/embargo_options',
    toValue(params),
  ] as const
}

export function getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.groups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution
        .groups(toValue(params))
        .embargo_options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution
          .groups(toValue(params))
          .embargo_options.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountInstitutionReviewCurationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>,
) {
  return ['account', '/account/institution/review/{curation_id}', toValue(params)] as const
}

export function getAccountInstitutionReviewCurationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>,
  options?: Parameters<ReturnType<typeof client.account.institution.review>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountInstitutionReviewCurationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution
        .review(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionReviewCurationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountInstitutionReviewCurationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution
          .review(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountInstitutionReviewCurationIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>,
  options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'account',
    '/account/institution/review/{curation_id}/comments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountInstitutionReviewCurationIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>,
  options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountInstitutionReviewCurationIdCommentsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution
        .review(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionReviewCurationIdCommentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountInstitutionReviewCurationIdCommentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution
          .review(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>) {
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
        .review(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.review>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountInstitutionReviewsQueryOptions(
  options?: Parameters<typeof client.account.institution.reviews.get>[0],
) {
  return {
    queryKey: getAccountInstitutionReviewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.reviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInstitutionReviewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.reviews.get({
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

export function getAccountInstitutionRolesQueryKey() {
  return ['account', '/account/institution/roles'] as const
}

export function getAccountInstitutionRolesQueryOptions(
  options?: Parameters<typeof client.account.institution.roles.get>[0],
) {
  return {
    queryKey: getAccountInstitutionRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.institution.roles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInstitutionRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution.roles.get({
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

export function getAccountInstitutionRolesAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.roles>[0]>,
) {
  return ['account', '/account/institution/roles/{account_id}', toValue(params)] as const
}

export function getAccountInstitutionRolesAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.account.institution.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountInstitutionRolesAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionRolesAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountInstitutionRolesAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.institution.roles>[0]>) {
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
      const { data, error } = await client.account.institution
        .roles(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.roles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.institution.roles>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.account.institution.roles>>>[0]
  >,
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
        .roles(toValue(params))(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.roles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.institution.roles>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.account.institution.roles>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.account.institution.roles>>
                >['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.users>[0]>,
) {
  return ['account', '/account/institution/users/{account_id}', toValue(params)] as const
}

export function getAccountInstitutionUsersAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.users>[0]>,
  options?: Parameters<ReturnType<typeof client.account.institution.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountInstitutionUsersAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.institution
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.institution.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInstitutionUsersAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountInstitutionUsersAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.institution
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountLicensesQueryKey() {
  return ['account', '/account/licenses'] as const
}

export function getAccountLicensesQueryOptions(
  options?: Parameters<typeof client.account.licenses.get>[0],
) {
  return {
    queryKey: getAccountLicensesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountLicensesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.licenses.get({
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

export function getAccountProjectsQueryKey(
  options?: Parameters<typeof client.account.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/projects', keyArgs] as const
}

export function getAccountProjectsQueryOptions(
  options?: Parameters<typeof client.account.projects.get>[0],
) {
  return {
    queryKey: getAccountProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountProjects<
  TData = Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.projects.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.projects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.projects.post>[0]
            options?: Parameters<typeof client.account.projects.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
) {
  return ['account', '/account/projects/{project_id}', toValue(params)] as const
}

export function getAccountProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.account.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>) {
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
      const { data, error } = await client.account.projects(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>) {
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
      const { data, error } = await client.account.projects(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
) {
  return ['account', '/account/projects/{project_id}/articles', toValue(params)] as const
}

export function getAccountProjectsProjectIdArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.account.projects>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountProjectsProjectIdArticlesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountProjectsProjectIdArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountProjectsProjectIdArticlesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>) {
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
      const { data, error } = await client.account
        .projects(toValue(params))
        .articles.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountProjectsProjectIdArticlesArticleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountProjectsProjectIdArticlesArticleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .articles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountProjectsProjectIdArticlesArticleIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .articles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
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
        .projects(toValue(params))
        .articles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}/files',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountProjectsProjectIdArticlesArticleIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .articles(toValue(params2))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountProjectsProjectIdArticlesArticleIdFilesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .articles(toValue(params2))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>[0]
  >,
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}/files/{file_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .articles(toValue(params2))
        .files(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['articles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .articles(toValue(params2))
          .files(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountProjectsProjectIdCollaboratorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
) {
  return ['account', '/account/projects/{project_id}/collaborators', toValue(params)] as const
}

export function getAccountProjectsProjectIdCollaboratorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountProjectsProjectIdCollaboratorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .collaborators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountProjectsProjectIdCollaboratorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountProjectsProjectIdCollaboratorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .collaborators.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.projects>['collaborators']>[0]
  >,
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
        .projects(toValue(params))
        .collaborators(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.account.projects>['collaborators']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>) {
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
      const { data, error } = await client.account
        .projects(toValue(params))
        .leave.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/projects/{project_id}/notes', toValue(params), keyArgs] as const
}

export function getAccountProjectsProjectIdNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountProjectsProjectIdNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountProjectsProjectIdNotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountProjectsProjectIdNotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .notes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>) {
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
      const { data, error } = await client.account
        .projects(toValue(params))
        .notes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['notes']>[0]>,
) {
  return [
    'account',
    '/account/projects/{project_id}/notes/{note_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountProjectsProjectIdNotesNoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['notes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountProjectsProjectIdNotesNoteIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .projects(toValue(params))
        .notes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['notes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountProjectsProjectIdNotesNoteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountProjectsProjectIdNotesNoteIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .projects(toValue(params))
          .notes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['notes']>[0]>,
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
        .projects(toValue(params))
        .notes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['notes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['notes']>[0]>,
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
        .projects(toValue(params))
        .notes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.projects>['notes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>) {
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
      const { data, error } = await client.account
        .projects(toValue(params))
        .publish.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getArticlesQueryOptions(options?: Parameters<typeof client.articles.get>[0]) {
  return {
    queryKey: getArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          ReturnType<typeof getArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.articles.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.articles.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.articles.search.post>[0]
            options?: Parameters<typeof client.articles.search.post>[1]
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

export function getArticlesArticleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
) {
  return ['articles', '/articles/{article_id}', toValue(params)] as const
}

export function getArticlesArticleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.articles>['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesArticleIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
) {
  return ['articles', '/articles/{article_id}/files', toValue(params)] as const
}

export function getArticlesArticleIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.articles>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesArticleIdFilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['files']>[0]>,
) {
  return [
    'articles',
    '/articles/{article_id}/files/{file_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getArticlesArticleIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdFilesFileIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdFilesFileIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
) {
  return ['articles', '/articles/{article_id}/versions', toValue(params)] as const
}

export function getArticlesArticleIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdVersionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdVersionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsVNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
) {
  return [
    'articles',
    '/articles/{article_id}/versions/{v_number}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getArticlesArticleIdVersionsVNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdVersionsVNumberQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdVersionsVNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdVersionsVNumberQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsVNumberConfidentialityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
) {
  return [
    'articles',
    '/articles/{article_id}/versions/{v_number}/confidentiality',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getArticlesArticleIdVersionsVNumberConfidentialityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getArticlesArticleIdVersionsVNumberConfidentialityQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .versions(toValue(params2))
        .confidentiality.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdVersionsVNumberConfidentialityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getArticlesArticleIdVersionsVNumberConfidentialityQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .versions(toValue(params2))
          .confidentiality.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsVNumberEmbargoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
) {
  return [
    'articles',
    '/articles/{article_id}/versions/{v_number}/embargo',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getArticlesArticleIdVersionsVNumberEmbargoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdVersionsVNumberEmbargoQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .versions(toValue(params2))
        .embargo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdVersionsVNumberEmbargoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdVersionsVNumberEmbargoQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .versions(toValue(params2))
          .embargo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesQueryKey() {
  return ['categories', '/categories'] as const
}

export function getCategoriesQueryOptions(options?: Parameters<typeof client.categories.get>[0]) {
  return {
    queryKey: getCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.get({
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

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions(options?: Parameters<typeof client.collections.get>[0]) {
  return {
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          ReturnType<typeof getCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.collections.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collection_id}', toValue(params)] as const
}

export function getCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection_id}/articles', toValue(params), keyArgs] as const
}

export function getCollectionsCollectionIdArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdArticlesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdArticlesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collection_id}/versions', toValue(params)] as const
}

export function getCollectionsCollectionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdVersionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdVersionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdVersionsVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['versions']>[0]>,
) {
  return [
    'collections',
    '/collections/{collection_id}/versions/{version_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdVersionsVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdVersionsVersionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdVersionsVersionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdVersionsVersionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFileDownloadFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.file.download>[0]>,
) {
  return ['file', '/file/download/{file_id}', toValue(params)] as const
}

export function getFileDownloadFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.file.download>[0]>,
  options?: Parameters<ReturnType<typeof client.file.download>['get']>[0],
) {
  return {
    queryKey: computed(() => getFileDownloadFileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.file
        .download(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.file.download>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFileDownloadFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file.download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFileDownloadFileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.file
          .download(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'institutions',
    '/institutions/{institution_string_id}/articles/filter-by',
    toValue(params),
    keyArgs,
  ] as const
}

export function getInstitutionsInstitutionStringIdArticlesFilterByQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getInstitutionsInstitutionStringIdArticlesFilterByQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .institutions(toValue(params))
        .articles['filter-by'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstitutionsInstitutionStringIdArticlesFilterByQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInstitutionsInstitutionStringIdArticlesFilterByQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .institutions(toValue(params))
          .articles['filter-by'].get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemTypesQueryKey(options?: Parameters<typeof client.item_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item_types', '/item_types', keyArgs] as const
}

export function getItemTypesQueryOptions(options?: Parameters<typeof client.item_types.get>[0]) {
  return {
    queryKey: getItemTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.item_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useItemTypes<
  TData = Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
          ReturnType<typeof getItemTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getItemTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.item_types.get({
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

export function getLicensesQueryKey() {
  return ['licenses', '/licenses'] as const
}

export function getLicensesQueryOptions(options?: Parameters<typeof client.licenses.get>[0]) {
  return {
    queryKey: getLicensesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          ReturnType<typeof getLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLicensesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.licenses.get({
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

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions(options?: Parameters<typeof client.projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.search.post>[0]
            options?: Parameters<typeof client.projects.search.post>[1]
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

export function getProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}', toValue(params)] as const
}

export function getProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}/articles', toValue(params)] as const
}

export function getProjectsProjectIdArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdArticlesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdArticlesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
