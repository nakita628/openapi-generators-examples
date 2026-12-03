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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.users.post>[0]
            options?: Parameters<typeof client.api.admin.users.post>[1]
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

export function getApiArticlesQueryOptions(
  options?: Parameters<typeof client.api.articles.get>[0],
) {
  return {
    queryKey: getApiArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiArticles<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.articles.get>>, { error: null }>['data'],
          ReturnType<typeof getApiArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.articles.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.articles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.articles.post>[0]
            options?: Parameters<typeof client.api.articles.post>[1]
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

export function getApiArticlesLatestQueryOptions(
  options?: Parameters<typeof client.api.articles.latest.get>[0],
) {
  return {
    queryKey: getApiArticlesLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.articles.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.articles.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiArticlesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiArticlesLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.articles.latest.get({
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

export function getApiArticlesMeQueryKey(
  options?: Parameters<typeof client.api.articles.me.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me', keyArgs] as const
}

export function getApiArticlesMeQueryOptions(
  options?: Parameters<typeof client.api.articles.me.get>[0],
) {
  return {
    queryKey: getApiArticlesMeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.articles.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiArticlesMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.articles.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.articles.me.get>>, { error: null }>['data'],
          ReturnType<typeof getApiArticlesMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiArticlesMeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.articles.me.get({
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

export function getApiArticlesMeAllQueryKey(
  options?: Parameters<typeof client.api.articles.me.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/all', keyArgs] as const
}

export function getApiArticlesMeAllQueryOptions(
  options?: Parameters<typeof client.api.articles.me.all.get>[0],
) {
  return {
    queryKey: getApiArticlesMeAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.articles.me.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiArticlesMeAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiArticlesMeAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.articles.me.all.get({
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

export function getApiArticlesMePublishedQueryKey(
  options?: Parameters<typeof client.api.articles.me.published.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/published', keyArgs] as const
}

export function getApiArticlesMePublishedQueryOptions(
  options?: Parameters<typeof client.api.articles.me.published.get>[0],
) {
  return {
    queryKey: getApiArticlesMePublishedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.articles.me.published.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.published.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiArticlesMePublishedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.published.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiArticlesMePublishedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.articles.me.published.get({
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

export function getApiArticlesMeUnpublishedQueryKey(
  options?: Parameters<typeof client.api.articles.me.unpublished.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/articles/me/unpublished', keyArgs] as const
}

export function getApiArticlesMeUnpublishedQueryOptions(
  options?: Parameters<typeof client.api.articles.me.unpublished.get>[0],
) {
  return {
    queryKey: getApiArticlesMeUnpublishedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.articles.me.unpublished.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.articles.me.unpublished.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.articles.me.unpublished.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiArticlesMeUnpublishedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.articles.me.unpublished.get({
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

export function getApiArticlesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
) {
  return ['api', '/api/articles/{id}', toValue(params)] as const
}

export function getApiArticlesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiArticlesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .articles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.articles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiArticlesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .articles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>) {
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
      const { data, error } = await client.api.articles(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>) {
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
      const { data, error } = await client.api
        .articles(toValue(params))
        .unpublish.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.articles>>[0]>,
) {
  return ['api', '/api/articles/{username}/{slug}', toValue(params), toValue(params2)] as const
}

export function getApiArticlesUsernameSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.articles>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.articles>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiArticlesUsernameSlugQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .articles(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.articles>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.articles>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiArticlesUsernameSlugQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .articles(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCommentsQueryKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function getApiCommentsQueryOptions(
  options?: Parameters<typeof client.api.comments.get>[0],
) {
  return {
    queryKey: getApiCommentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCommentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.comments.get({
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

export function getApiCommentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
) {
  return ['api', '/api/comments/{id}', toValue(params)] as const
}

export function getApiCommentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCommentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCommentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCommentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDisplayAdsQueryKey() {
  return ['api', '/api/display_ads'] as const
}

export function getApiDisplayAdsQueryOptions(
  options?: Parameters<typeof client.api.display_ads.get>[0],
) {
  return {
    queryKey: getApiDisplayAdsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.display_ads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDisplayAds<
  TData = Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.display_ads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.display_ads.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDisplayAdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.display_ads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDisplayAdsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.display_ads.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.display_ads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.display_ads.post>[0]
            options?: Parameters<typeof client.api.display_ads.post>[1]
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

export function getApiDisplayAdsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.display_ads>[0]>,
) {
  return ['api', '/api/display_ads/{id}', toValue(params)] as const
}

export function getApiDisplayAdsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.display_ads>[0]>,
  options?: Parameters<ReturnType<typeof client.api.display_ads>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDisplayAdsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .display_ads(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.display_ads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.display_ads>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDisplayAdsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.display_ads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDisplayAdsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .display_ads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.display_ads>[0]>) {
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
      const { data, error } = await client.api.display_ads(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.display_ads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.display_ads>[0]>) {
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
      const { data, error } = await client.api
        .display_ads(toValue(params))
        .unpublish.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.display_ads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiFollowersUsersQueryOptions(
  options?: Parameters<typeof client.api.followers.users.get>[0],
) {
  return {
    queryKey: getApiFollowersUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.followers.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.followers.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.followers.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFollowersUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.followers.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFollowersUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.followers.users.get({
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

export function getApiFollowsTagsQueryKey() {
  return ['api', '/api/follows/tags'] as const
}

export function getApiFollowsTagsQueryOptions(
  options?: Parameters<typeof client.api.follows.tags.get>[0],
) {
  return {
    queryKey: getApiFollowsTagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.follows.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFollowsTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.follows.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.follows.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getApiFollowsTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.follows.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFollowsTagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.follows.tags.get({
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

export function getApiOrganizationsUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
) {
  return ['api', '/api/organizations/{username}', toValue(params)] as const
}

export function getApiOrganizationsUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOrganizationsUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrganizationsUsernameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsUsernameArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{username}/articles', toValue(params), keyArgs] as const
}

export function getApiOrganizationsUsernameArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.organizations>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOrganizationsUsernameArticlesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .organizations(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrganizationsUsernameArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsUsernameArticlesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .organizations(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsUsernameUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations/{username}/users', toValue(params), keyArgs] as const
}

export function getApiOrganizationsUsernameUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.organizations>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOrganizationsUsernameUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .organizations(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.organizations>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrganizationsUsernameUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsUsernameUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .organizations(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPagesQueryKey() {
  return ['api', '/api/pages'] as const
}

export function getApiPagesQueryOptions(options?: Parameters<typeof client.api.pages.get>[0]) {
  return {
    queryKey: getApiPagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPages<
  TData = Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.pages.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pages.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.pages.post>[0]
            options?: Parameters<typeof client.api.pages.post>[1]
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

export function getApiPagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pages>[0]>,
) {
  return ['api', '/api/pages/{id}', toValue(params)] as const
}

export function getApiPagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .pages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .pages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPagesIdMutationKey() {
  return ['api', '/api/pages/{id}', 'PUT'] as const
}

export function getPutApiPagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pages>[0]>) {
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
      const { data, error } = await client.api.pages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pages>[0]>) {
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
      const { data, error } = await client.api.pages(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.pages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiPodcastEpisodesQueryOptions(
  options?: Parameters<typeof client.api.podcast_episodes.get>[0],
) {
  return {
    queryKey: getApiPodcastEpisodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.podcast_episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.podcast_episodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPodcastEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.podcast_episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPodcastEpisodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.podcast_episodes.get({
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

export function getApiProfileImagesUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.profile_images>[0]>,
) {
  return ['api', '/api/profile_images/{username}', toValue(params)] as const
}

export function getApiProfileImagesUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.profile_images>[0]>,
  options?: Parameters<ReturnType<typeof client.api.profile_images>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiProfileImagesUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .profile_images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.profile_images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.profile_images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProfileImagesUsernameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiProfileImagesUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .profile_images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.reactions.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.reactions.post>[0]
            options: Parameters<typeof client.api.reactions.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiReadinglistQueryOptions(
  options?: Parameters<typeof client.api.readinglist.get>[0],
) {
  return {
    queryKey: getApiReadinglistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.readinglist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiReadinglist<
  TData = Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.readinglist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.readinglist.get>>, { error: null }>['data'],
          ReturnType<typeof getApiReadinglistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.readinglist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiReadinglistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.readinglist.get({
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

export function getApiTagsQueryKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function getApiTagsQueryOptions(options?: Parameters<typeof client.api.tags.get>[0]) {
  return {
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tags.get({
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

export function getApiUsersMeQueryKey() {
  return ['api', '/api/users/me'] as const
}

export function getApiUsersMeQueryOptions(options?: Parameters<typeof client.api.users.me.get>[0]) {
  return {
    queryKey: getApiUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.users.me.get({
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

export function getApiUsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
) {
  return ['api', '/api/users/{id}', toValue(params)] as const
}

export function getApiUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>) {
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
      const { data, error } = await client.api.users(toValue(params)).suspend.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>) {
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
      const { data, error } = await client.api.users(toValue(params)).unpublish.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiVideosQueryOptions(options?: Parameters<typeof client.api.videos.get>[0]) {
  return {
    queryKey: getApiVideosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVideos<
  TData = Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.videos.get>>, { error: null }>['data'],
          ReturnType<typeof getApiVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVideosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.videos.get({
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
