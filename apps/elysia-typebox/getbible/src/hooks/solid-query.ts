import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getChecksumJsonKey() {
  return ['checksum.json'] as const
}

export function getChecksumShaKey() {
  return ['checksum.sha'] as const
}

export function getChecksumTxtKey() {
  return ['checksum.txt'] as const
}

export function getOpenapiJsonKey() {
  return ['openapi.json'] as const
}

export function getOpenapiShaKey() {
  return ['openapi.sha'] as const
}

export function getTranslationsJsonKey() {
  return ['translations.json'] as const
}

export function getTranslationsShaKey() {
  return ['translations.sha'] as const
}

export function getTranslationsTxtKey() {
  return ['translations.txt'] as const
}

export function getAbbreviationKey() {
  return ['{abbreviation}'] as const
}

export function getTranslationsJsonQueryKey() {
  return ['translations.json', '/translations.json'] as const
}

export function getTranslationsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['translations.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['translations.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['translations.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['translations.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTranslationsJsonQueryKey>
  >({
    queryKey: getTranslationsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['translations.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTranslationsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['translations.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['translations.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['translations.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTranslationsJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['translations.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTranslationsJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTranslationsTxtQueryKey() {
  return ['translations.txt', '/translations.txt'] as const
}

export function getTranslationsTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['translations.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['translations.txt']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['translations.txt']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['translations.txt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTranslationsTxtQueryKey>
  >({
    queryKey: getTranslationsTxtQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['translations.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTranslationsTxt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['translations.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['translations.txt']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['translations.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTranslationsTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['translations.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTranslationsTxtQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTranslationsShaQueryKey() {
  return ['translations.sha', '/translations.sha'] as const
}

export function getTranslationsShaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['translations.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['translations.sha']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['translations.sha']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['translations.sha']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTranslationsShaQueryKey>
  >({
    queryKey: getTranslationsShaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['translations.sha'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTranslationsSha<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['translations.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['translations.sha']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['translations.sha']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTranslationsShaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['translations.sha']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTranslationsShaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChecksumJsonQueryKey() {
  return ['checksum.json', '/checksum.json'] as const
}

export function getChecksumJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checksum.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checksum.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['checksum.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['checksum.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChecksumJsonQueryKey>
  >({
    queryKey: getChecksumJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['checksum.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChecksumJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checksum.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checksum.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['checksum.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChecksumJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['checksum.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecksumJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChecksumTxtQueryKey() {
  return ['checksum.txt', '/checksum.txt'] as const
}

export function getChecksumTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checksum.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checksum.txt']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['checksum.txt']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['checksum.txt']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChecksumTxtQueryKey>
  >({
    queryKey: getChecksumTxtQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['checksum.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChecksumTxt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checksum.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checksum.txt']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['checksum.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChecksumTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['checksum.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecksumTxtQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChecksumShaQueryKey() {
  return ['checksum.sha', '/checksum.sha'] as const
}

export function getChecksumShaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checksum.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checksum.sha']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['checksum.sha']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['checksum.sha']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChecksumShaQueryKey>
  >({
    queryKey: getChecksumShaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['checksum.sha'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChecksumSha<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checksum.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checksum.sha']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['checksum.sha']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChecksumShaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['checksum.sha']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecksumShaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAbbreviationBooksJsonQueryKey(params: Parameters<typeof client>[0]) {
  return ['{abbreviation}', '/{abbreviation}/books.json', params] as const
}

export function getAbbreviationBooksJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['books.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['books.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['books.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['books.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBooksJsonQueryKey>
  >({
    queryKey: getAbbreviationBooksJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['books.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBooksJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['books.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['books.json']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['books.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBooksJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['books.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBooksJsonQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBooksTxtQueryKey(params: Parameters<typeof client>[0]) {
  return ['{abbreviation}', '/{abbreviation}/books.txt', params] as const
}

export function getAbbreviationBooksTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['books.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['books.txt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['books.txt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['books.txt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBooksTxtQueryKey>
  >({
    queryKey: getAbbreviationBooksTxtQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['books.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBooksTxt<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['books.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['books.txt']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['books.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBooksTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['books.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBooksTxtQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBooksShaQueryKey(params: Parameters<typeof client>[0]) {
  return ['{abbreviation}', '/{abbreviation}/books.sha', params] as const
}

export function getAbbreviationBooksShaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['books.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['books.sha']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['books.sha']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['books.sha']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBooksShaQueryKey>
  >({
    queryKey: getAbbreviationBooksShaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['books.sha'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBooksSha<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['books.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['books.sha']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['books.sha']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBooksShaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['books.sha']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBooksShaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationChecksumJsonQueryKey(params: Parameters<typeof client>[0]) {
  return ['{abbreviation}', '/{abbreviation}/checksum.json', params] as const
}

export function getAbbreviationChecksumJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['checksum.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['checksum.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationChecksumJsonQueryKey>
  >({
    queryKey: getAbbreviationChecksumJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['checksum.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationChecksumJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.json']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['checksum.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationChecksumJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['checksum.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationChecksumJsonQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationChecksumTxtQueryKey(params: Parameters<typeof client>[0]) {
  return ['{abbreviation}', '/{abbreviation}/checksum.txt', params] as const
}

export function getAbbreviationChecksumTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.txt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['checksum.txt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['checksum.txt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationChecksumTxtQueryKey>
  >({
    queryKey: getAbbreviationChecksumTxtQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['checksum.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationChecksumTxt<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.txt']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['checksum.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationChecksumTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['checksum.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationChecksumTxtQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationChecksumShaQueryKey(params: Parameters<typeof client>[0]) {
  return ['{abbreviation}', '/{abbreviation}/checksum.sha', params] as const
}

export function getAbbreviationChecksumShaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.sha']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['checksum.sha']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['checksum.sha']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationChecksumShaQueryKey>
  >({
    queryKey: getAbbreviationChecksumShaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['checksum.sha'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationChecksumSha<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['checksum.sha']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['checksum.sha']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationChecksumShaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['checksum.sha']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationChecksumShaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBookChaptersJsonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{abbreviation}', '/{abbreviation}/{book}/chapters.json', params, params2] as const
}

export function getAbbreviationBookChaptersJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBookChaptersJsonQueryKey>
  >({
    queryKey: getAbbreviationBookChaptersJsonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['chapters.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBookChaptersJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBookChaptersJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['chapters.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBookChaptersJsonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBookChaptersTxtQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{abbreviation}', '/{abbreviation}/{book}/chapters.txt', params, params2] as const
}

export function getAbbreviationBookChaptersTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBookChaptersTxtQueryKey>
  >({
    queryKey: getAbbreviationBookChaptersTxtQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['chapters.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBookChaptersTxt<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBookChaptersTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['chapters.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBookChaptersTxtQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBookChaptersShaQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{abbreviation}', '/{abbreviation}/{book}/chapters.sha', params, params2] as const
}

export function getAbbreviationBookChaptersShaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBookChaptersShaQueryKey>
  >({
    queryKey: getAbbreviationBookChaptersShaQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['chapters.sha'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBookChaptersSha<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBookChaptersShaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['chapters.sha']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBookChaptersShaQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBookChecksumJsonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{abbreviation}', '/{abbreviation}/{book}/checksum.json', params, params2] as const
}

export function getAbbreviationBookChecksumJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBookChecksumJsonQueryKey>
  >({
    queryKey: getAbbreviationBookChecksumJsonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['checksum.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBookChecksumJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBookChecksumJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['checksum.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBookChecksumJsonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBookChecksumTxtQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{abbreviation}', '/{abbreviation}/{book}/checksum.txt', params, params2] as const
}

export function getAbbreviationBookChecksumTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBookChecksumTxtQueryKey>
  >({
    queryKey: getAbbreviationBookChecksumTxtQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['checksum.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBookChecksumTxt<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBookChecksumTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['checksum.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBookChecksumTxtQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAbbreviationBookChecksumShaQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{abbreviation}', '/{abbreviation}/{book}/checksum.sha', params, params2] as const
}

export function getAbbreviationBookChecksumShaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAbbreviationBookChecksumShaQueryKey>
  >({
    queryKey: getAbbreviationBookChecksumShaQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['checksum.sha'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAbbreviationBookChecksumSha<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAbbreviationBookChecksumShaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['checksum.sha']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAbbreviationBookChecksumShaQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiJsonQueryKey>
  >({
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOpenapiShaQueryKey() {
  return ['openapi.sha', '/openapi.sha'] as const
}

export function getOpenapiShaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.sha']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['openapi.sha']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['openapi.sha']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiShaQueryKey>
  >({
    queryKey: getOpenapiShaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['openapi.sha'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapiSha<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.sha']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.sha']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.sha']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiShaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.sha']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiShaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
