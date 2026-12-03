import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getGifsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.get>>['error'], null>,
>(options?: Parameters<typeof client.gifs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gifs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGifsQueryKey>
  >({
    queryKey: getGifsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gifs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGifs<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGifsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gifs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGifsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGifsRandomQueryKey(options?: Parameters<typeof client.gifs.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/random', keyArgs] as const
}

export function getGifsRandomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.random.get>>['error'], null>,
>(options?: Parameters<typeof client.gifs.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gifs.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGifsRandomQueryKey>
  >({
    queryKey: getGifsRandomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gifs.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGifsRandom<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.random.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.random.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGifsRandomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gifs.random.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGifsRandomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGifsSearchQueryKey(options: Parameters<typeof client.gifs.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/search', keyArgs] as const
}

export function getGifsSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.search.get>>['error'], null>,
>(options: Parameters<typeof client.gifs.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gifs.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGifsSearchQueryKey>
  >({
    queryKey: getGifsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gifs.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGifsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGifsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gifs.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGifsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGifsTranslateQueryKey(options: Parameters<typeof client.gifs.translate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/translate', keyArgs] as const
}

export function getGifsTranslateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.translate.get>>['error'], null>,
>(options: Parameters<typeof client.gifs.translate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gifs.translate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGifsTranslateQueryKey>
  >({
    queryKey: getGifsTranslateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gifs.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGifsTranslate<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.translate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.translate.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGifsTranslateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gifs.translate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGifsTranslateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGifsTrendingQueryKey(options?: Parameters<typeof client.gifs.trending.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gifs', '/gifs/trending', keyArgs] as const
}

export function getGifsTrendingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.trending.get>>['error'], null>,
>(options?: Parameters<typeof client.gifs.trending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gifs.trending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGifsTrendingQueryKey>
  >({
    queryKey: getGifsTrendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gifs.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGifsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.gifs.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gifs.trending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gifs.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGifsTrendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gifs.trending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGifsTrendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGifsGifIdQueryKey(params: Parameters<typeof client.gifs>[0]) {
  return ['gifs', '/gifs/{gifId}', params] as const
}

export function getGifsGifIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.gifs>[0],
  options?: Parameters<ReturnType<typeof client.gifs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGifsGifIdQueryKey>
  >({
    queryKey: getGifsGifIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .gifs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGifsGifId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.gifs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gifs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGifsGifIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gifs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGifsGifIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStickersRandomQueryKey(
  options?: Parameters<typeof client.stickers.random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/random', keyArgs] as const
}

export function getStickersRandomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stickers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.random.get>>['error'], null>,
>(options?: Parameters<typeof client.stickers.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stickers.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStickersRandomQueryKey>
  >({
    queryKey: getStickersRandomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stickers.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStickersRandom<
  TData = Extract<Awaited<ReturnType<typeof client.stickers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.random.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stickers.random.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStickersRandomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stickers.random.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStickersRandomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStickersSearchQueryKey(
  options: Parameters<typeof client.stickers.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/search', keyArgs] as const
}

export function getStickersSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stickers.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.search.get>>['error'], null>,
>(options: Parameters<typeof client.stickers.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stickers.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStickersSearchQueryKey>
  >({
    queryKey: getStickersSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stickers.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStickersSearch<
  TData = Extract<Awaited<ReturnType<typeof client.stickers.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stickers.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStickersSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stickers.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStickersSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStickersTranslateQueryKey(
  options: Parameters<typeof client.stickers.translate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/translate', keyArgs] as const
}

export function getStickersTranslateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stickers.translate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.translate.get>>['error'], null>,
>(options: Parameters<typeof client.stickers.translate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stickers.translate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStickersTranslateQueryKey>
  >({
    queryKey: getStickersTranslateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stickers.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStickersTranslate<
  TData = Extract<
    Awaited<ReturnType<typeof client.stickers.translate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.translate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.stickers.translate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStickersTranslateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stickers.translate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStickersTranslateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStickersTrendingQueryKey(
  options?: Parameters<typeof client.stickers.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stickers', '/stickers/trending', keyArgs] as const
}

export function getStickersTrendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stickers.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.trending.get>>['error'], null>,
>(options?: Parameters<typeof client.stickers.trending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stickers.trending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStickersTrendingQueryKey>
  >({
    queryKey: getStickersTrendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stickers.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStickersTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.stickers.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stickers.trending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.stickers.trending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStickersTrendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stickers.trending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStickersTrendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
