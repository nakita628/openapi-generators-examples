import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountArticles<
  TData = Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountArticlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.articles.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.articles.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.articles.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountArticlesExportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountArticlesExport<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountArticlesArticleIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountArticlesArticleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdAuthorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['authors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdAuthorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountArticlesArticleIdAuthorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdAuthorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountArticlesArticleIdAuthorsAuthorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['authors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountArticlesArticleIdAuthorsAuthorIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['categories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdCategoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountArticlesArticleIdCategoriesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdCategoriesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountArticlesArticleIdCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['categories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountArticlesArticleIdCategoriesCategoryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleIdConfidentiality<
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
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdConfidentialityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdConfidentialityQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountArticlesArticleIdConfidentialityMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountArticlesArticleIdConfidentialityMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleIdEmbargo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdEmbargoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdEmbargoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountArticlesArticleIdEmbargoMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountArticlesArticleIdEmbargoMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdFilesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleIdFilesFileId<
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
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdFilesFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdFilesFileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountArticlesArticleIdFilesFileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountArticlesArticleIdPrivateLinks<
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
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountArticlesArticleIdPrivateLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountArticlesArticleIdPrivateLinksQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdPrivateLinksMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountArticlesArticleIdPrivateLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountArticlesArticleIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountArticlesArticleIdPrivateLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdPublishMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdReserveDoi<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdReserveDoiMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdReserveHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdReserveHandleMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountArticlesArticleIdResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountArticlesArticleIdResourceMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleIdVersionsVersionIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountArticlesArticleIdVersionsVersionIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAccountArticlesArticleIdVersionsVersionIdUpdateThumb<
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
  params: () => Parameters<typeof client.account.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAccountArticlesArticleIdVersionsVersionIdUpdateThumbMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountAuthorsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.authors.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountAuthorsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountAuthorsAuthorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.authors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountAuthorsAuthorIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.authors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountAuthorsAuthorIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.collections.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCollectionsCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountCollectionsCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountCollectionsCollectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountCollectionsCollectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountCollectionsCollectionIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCollectionsCollectionIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountCollectionsCollectionIdArticlesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountCollectionsCollectionIdArticlesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdArticlesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountCollectionsCollectionIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.account.collections>['articles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAccountCollectionsCollectionIdArticlesArticleIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountCollectionsCollectionIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCollectionsCollectionIdAuthorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['authors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountCollectionsCollectionIdAuthorsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountCollectionsCollectionIdAuthorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdAuthorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountCollectionsCollectionIdAuthorsAuthorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.account.collections>['authors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountCollectionsCollectionIdAuthorsAuthorIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountCollectionsCollectionIdCategories<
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
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCollectionsCollectionIdCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['categories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountCollectionsCollectionIdCategoriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountCollectionsCollectionIdCategoriesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdCategoriesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountCollectionsCollectionIdCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.account.collections>['categories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAccountCollectionsCollectionIdCategoriesCategoryIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountCollectionsCollectionIdPrivateLinks<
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
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCollectionsCollectionIdPrivateLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.collections>['private_links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountCollectionsCollectionIdPrivateLinksQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdPrivateLinksMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAccountCollectionsCollectionIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountCollectionsCollectionIdPrivateLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountCollectionsCollectionIdPrivateLinksLinkId<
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
  params: () => Parameters<typeof client.account.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAccountCollectionsCollectionIdPrivateLinksLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdPublishMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdReserveDoi<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdReserveDoiMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdReserveHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdReserveHandleMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountCollectionsCollectionIdResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCollectionsCollectionIdResourceMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountFundingSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.funding.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountFundingSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountInstitution<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountInstitutionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountInstitutionAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountInstitutionAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountInstitutionAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountInstitutionAccountsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountInstitutionAccountsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountInstitutionAccountsSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAccountInstitutionAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.institution.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountInstitutionAccountsAccountIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountInstitutionArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.articles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.articles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountInstitutionArticlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountInstitutionCustomFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionCustomFieldsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.custom_fields.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInstitutionCustomFieldsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountInstitutionCustomFieldsCustomFieldIdItemsUpload<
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
  params: () => Parameters<typeof client.account.institution.custom_fields>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAccountInstitutionCustomFieldsCustomFieldIdItemsUploadMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountInstitutionEmbargoOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionEmbargoOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.embargo_options.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInstitutionEmbargoOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountInstitutionGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountInstitutionGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountInstitutionGroupsGroupIdEmbargoOptions<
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
  params: () => Parameters<typeof client.account.institution.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInstitutionGroupsGroupIdEmbargoOptionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAccountInstitutionReviewCurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.institution.review>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionReviewCurationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.review>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInstitutionReviewCurationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountInstitutionReviewCurationIdComments<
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
  params: () => Parameters<typeof client.account.institution.review>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionReviewCurationIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInstitutionReviewCurationIdCommentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountInstitutionReviewCurationIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.institution.review>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountInstitutionReviewCurationIdCommentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountInstitutionReviews<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.reviews.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountInstitutionReviewsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountInstitutionRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.institution.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.institution.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.institution.roles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountInstitutionRolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountInstitutionRolesAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.institution.roles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionRolesAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.roles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInstitutionRolesAccountIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountInstitutionRolesAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.institution.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountInstitutionRolesAccountIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountInstitutionRolesAccountIdGroupIdRoleId<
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
  params: () => Parameters<typeof client.account.institution.roles>[0],
  params2: () => Parameters<ReturnType<typeof client.account.institution.roles>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.account.institution.roles>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountInstitutionRolesAccountIdGroupIdRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountInstitutionUsersAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.institution.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInstitutionUsersAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.institution.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInstitutionUsersAccountIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.licenses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountLicensesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.licenses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountLicensesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountProjects<
  TData = Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountProjectsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountProjectsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountProjectsProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountProjectsProjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountProjectsProjectIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountProjectsProjectIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountProjectsProjectIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountProjectsProjectIdArticlesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountProjectsProjectIdArticlesArticleId<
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
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountProjectsProjectIdArticlesArticleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdArticlesArticleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteAccountProjectsProjectIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountProjectsProjectIdArticlesArticleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountProjectsProjectIdArticlesArticleIdFiles<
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
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdArticlesArticleIdFilesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAccountProjectsProjectIdArticlesArticleIdFilesFileId<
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
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAccountProjectsProjectIdCollaborators<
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
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountProjectsProjectIdCollaboratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdCollaboratorsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountProjectsProjectIdCollaborators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountProjectsProjectIdCollaboratorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountProjectsProjectIdCollaboratorsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['collaborators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountProjectsProjectIdCollaboratorsUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountProjectsProjectIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountProjectsProjectIdLeaveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountProjectsProjectIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountProjectsProjectIdNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdNotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountProjectsProjectIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountProjectsProjectIdNotesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountProjectsProjectIdNotesNoteId<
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
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountProjectsProjectIdNotesNoteIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountProjectsProjectIdNotesNoteIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountProjectsProjectIdNotesNoteIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountProjectsProjectIdNotesNoteIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountProjectsProjectIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountProjectsProjectIdPublishMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.articles.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.articles.search.post>[0]
            options?: Parameters<typeof client.articles.search.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostArticlesSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArticlesArticleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createArticlesArticleIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createArticlesArticleIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.articles>['files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdFilesFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['files']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdFilesFileIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createArticlesArticleIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createArticlesArticleIdVersionsVNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdVersionsVNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdVersionsVNumberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createArticlesArticleIdVersionsVNumberConfidentiality<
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
  params: () => Parameters<typeof client.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdVersionsVNumberConfidentialityQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createArticlesArticleIdVersionsVNumberEmbargo<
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
  params: () => Parameters<typeof client.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getArticlesArticleIdVersionsVNumberEmbargoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdVersionsVNumberEmbargoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCollectionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCollectionsCollectionIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCollectionsCollectionIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCollectionsCollectionIdVersionsVersionId<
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
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdVersionsVersionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdVersionsVersionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createFileDownloadFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.file.download>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileDownloadFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file.download>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFileDownloadFileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostInstitutionHrfeedUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstitutionHrfeedUploadMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createInstitutionsInstitutionStringIdArticlesFilterBy<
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
  params: () => Parameters<typeof client.institutions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstitutionsInstitutionStringIdArticlesFilterByQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInstitutionsInstitutionStringIdArticlesFilterByQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createItemTypes<
  TData = Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLicensesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLicensesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostProjectsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.search.post>[0]
            options?: Parameters<typeof client.projects.search.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsProjectIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createProjectsProjectIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
