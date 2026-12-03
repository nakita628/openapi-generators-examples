import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getGifsKey() {
  return ['gifs'] as const
}

export function getStickersKey() {
  return ['stickers'] as const
}

export function getGifsQueryKey(options?: Parameters<typeof client.gifs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs', keyArgs] as const
}

export function getGifsQueryOptions(options?: Parameters<typeof client.gifs.get>[0]) {
  return {
    queryKey: getGifsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gifs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGifs<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gifs.get>>, { error: null }>['data'],
          ReturnType<typeof getGifsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gifs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGifsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gifs.get({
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

export function getGifsRandomQueryKey(options?: Parameters<typeof client.gifs.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/random', keyArgs] as const
}

export function getGifsRandomQueryOptions(options?: Parameters<typeof client.gifs.random.get>[0]) {
  return {
    queryKey: getGifsRandomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gifs.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGifsRandom<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gifs.random.get>>, { error: null }>['data'],
          ReturnType<typeof getGifsRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gifs.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGifsRandomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gifs.random.get({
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

export function getGifsSearchQueryKey(options: Parameters<typeof client.gifs.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/search', keyArgs] as const
}

export function getGifsSearchQueryOptions(options: Parameters<typeof client.gifs.search.get>[0]) {
  return {
    queryKey: getGifsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gifs.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGifsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gifs.search.get>>, { error: null }>['data'],
          ReturnType<typeof getGifsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gifs.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGifsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gifs.search.get({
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

export function getGifsTranslateQueryKey(options: Parameters<typeof client.gifs.translate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/translate', keyArgs] as const
}

export function getGifsTranslateQueryOptions(
  options: Parameters<typeof client.gifs.translate.get>[0],
) {
  return {
    queryKey: getGifsTranslateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gifs.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGifsTranslate<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.translate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.translate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gifs.translate.get>>, { error: null }>['data'],
          ReturnType<typeof getGifsTranslateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gifs.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGifsTranslateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gifs.translate.get({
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

export function getGifsTrendingQueryKey(options?: Parameters<typeof client.gifs.trending.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/trending', keyArgs] as const
}

export function getGifsTrendingQueryOptions(
  options?: Parameters<typeof client.gifs.trending.get>[0],
) {
  return {
    queryKey: getGifsTrendingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gifs.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGifsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gifs.trending.get>>, { error: null }>['data'],
          ReturnType<typeof getGifsTrendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gifs.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGifsTrendingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gifs.trending.get({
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

export function getGifsGifIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.gifs>[0]>) {
  return ['gifs', '/gifs/{gifId}', toValue(params)] as const
}

export function getGifsGifIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gifs>[0]>,
  options?: Parameters<ReturnType<typeof client.gifs>['get']>[0],
) {
  return {
    queryKey: computed(() => getGifsGifIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .gifs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGifsGifId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gifs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGifsGifIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gifs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGifsGifIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .gifs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStickersRandomQueryKey(
  options?: Parameters<typeof client.stickers.random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/random', keyArgs] as const
}

export function getStickersRandomQueryOptions(
  options?: Parameters<typeof client.stickers.random.get>[0],
) {
  return {
    queryKey: getStickersRandomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stickers.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStickersRandom<
  TData = Extract<Awaited<ReturnType<typeof client.stickers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stickers.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stickers.random.get>>, { error: null }>['data'],
          ReturnType<typeof getStickersRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stickers.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStickersRandomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stickers.random.get({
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

export function getStickersSearchQueryKey(
  options: Parameters<typeof client.stickers.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/search', keyArgs] as const
}

export function getStickersSearchQueryOptions(
  options: Parameters<typeof client.stickers.search.get>[0],
) {
  return {
    queryKey: getStickersSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stickers.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStickersSearch<
  TData = Extract<Awaited<ReturnType<typeof client.stickers.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stickers.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stickers.search.get>>, { error: null }>['data'],
          ReturnType<typeof getStickersSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stickers.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStickersSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stickers.search.get({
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

export function getStickersTranslateQueryKey(
  options: Parameters<typeof client.stickers.translate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/translate', keyArgs] as const
}

export function getStickersTranslateQueryOptions(
  options: Parameters<typeof client.stickers.translate.get>[0],
) {
  return {
    queryKey: getStickersTranslateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stickers.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStickersTranslate<
  TData = Extract<
    Awaited<ReturnType<typeof client.stickers.translate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.translate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stickers.translate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stickers.translate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStickersTranslateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stickers.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStickersTranslateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stickers.translate.get({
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

export function getStickersTrendingQueryKey(
  options?: Parameters<typeof client.stickers.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/trending', keyArgs] as const
}

export function getStickersTrendingQueryOptions(
  options?: Parameters<typeof client.stickers.trending.get>[0],
) {
  return {
    queryKey: getStickersTrendingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stickers.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStickersTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.stickers.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stickers.trending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stickers.trending.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStickersTrendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stickers.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStickersTrendingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stickers.trending.get({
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
