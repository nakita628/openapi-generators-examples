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

export function getV1Key() {
  return ['v1'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getV1CrawlQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.crawl>[0]>,
) {
  return ['v1', '/v1/crawl/{query}', toValue(params)] as const
}

export function getV1CrawlQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.crawl>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.crawl>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CrawlQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .crawl(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CrawlQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.crawl>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.crawl>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CrawlQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.crawl>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CrawlQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .crawl(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ImagesQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.images>[0]>,
) {
  return ['v1', '/v1/images/{query}', toValue(params)] as const
}

export function getV1ImagesQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ImagesQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ImagesQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ImagesQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ImagesQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1NewsQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.news>[0]>,
) {
  return ['v1', '/v1/news/{query}', toValue(params)] as const
}

export function getV1NewsQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.news>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.news>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NewsQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .news(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1NewsQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.news>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.news>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NewsQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.news>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NewsQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .news(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1SearchQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.search>[0]>,
) {
  return ['v1', '/v1/search/{query}', toValue(params)] as const
}

export function getV1SearchQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.search>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SearchQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SearchQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SearchQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostV1SerpIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.serp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.serp.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.serp.post>[0]
            options?: Parameters<typeof client.v1.serp.post>[1]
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
  const mutationDefaults = getPostV1SerpIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
