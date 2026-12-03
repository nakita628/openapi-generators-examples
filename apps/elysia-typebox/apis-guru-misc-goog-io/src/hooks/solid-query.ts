import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1CrawlQueryQueryKey(params: Parameters<typeof client.v1.crawl>[0]) {
  return ['v1', '/v1/crawl/{query}', params] as const
}

export function getV1CrawlQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.crawl>[0],
  options?: Parameters<ReturnType<typeof client.v1.crawl>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CrawlQueryQueryKey>
  >({
    queryKey: getV1CrawlQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .crawl(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1CrawlQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.crawl>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CrawlQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.crawl>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1CrawlQueryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1ImagesQueryQueryKey(params: Parameters<typeof client.v1.images>[0]) {
  return ['v1', '/v1/images/{query}', params] as const
}

export function getV1ImagesQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.images>[0],
  options?: Parameters<ReturnType<typeof client.v1.images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImagesQueryQueryKey>
  >({
    queryKey: getV1ImagesQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ImagesQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ImagesQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ImagesQueryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1NewsQueryQueryKey(params: Parameters<typeof client.v1.news>[0]) {
  return ['v1', '/v1/news/{query}', params] as const
}

export function getV1NewsQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.news>[0],
  options?: Parameters<ReturnType<typeof client.v1.news>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NewsQueryQueryKey>
  >({
    queryKey: getV1NewsQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .news(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1NewsQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.news>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1NewsQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.news>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NewsQueryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1SearchQueryQueryKey(params: Parameters<typeof client.v1.search>[0]) {
  return ['v1', '/v1/search/{query}', params] as const
}

export function getV1SearchQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.search>[0],
  options?: Parameters<ReturnType<typeof client.v1.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SearchQueryQueryKey>
  >({
    queryKey: getV1SearchQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1SearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.search>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SearchQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SearchQueryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1SerpIndexMutationKey() {
  return ['v1', '/v1/serp/', 'POST'] as const
}

export function getPostV1SerpIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.serp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.serp.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.serp.post>[0]
      options?: Parameters<typeof client.v1.serp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SerpIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.serp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SerpIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.serp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.serp.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.serp.post>[0]
            options?: Parameters<typeof client.v1.serp.post>[1]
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
    const mutationDefaults = getPostV1SerpIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
