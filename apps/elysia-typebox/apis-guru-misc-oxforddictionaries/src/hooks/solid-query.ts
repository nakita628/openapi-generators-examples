import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getDomainsKey() {
  return ['domains'] as const
}

export function getEntriesKey() {
  return ['entries'] as const
}

export function getFiltersKey() {
  return ['filters'] as const
}

export function getGrammaticalFeaturesKey() {
  return ['grammaticalFeatures'] as const
}

export function getInflectionsKey() {
  return ['inflections'] as const
}

export function getLanguagesKey() {
  return ['languages'] as const
}

export function getLexicalcategoriesKey() {
  return ['lexicalcategories'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getRegistersKey() {
  return ['registers'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getWordlistKey() {
  return ['wordlist'] as const
}

export function getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryKey(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
) {
  return [
    'domains',
    '/domains/{source_domains_language}/{target_domains_language}',
    params,
    params2,
  ] as const
}

export function getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryKey>
  >({
    queryKey: getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsSourceDomainsLanguageTargetDomainsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domains>[0],
  params2: () => Parameters<ReturnType<typeof client.domains>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDomainsSourceLanguageQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{source_language}', params] as const
}

export function getDomainsSourceLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsSourceLanguageQueryKey>
  >({
    queryKey: getDomainsSourceLanguageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.domains>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsSourceLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomainsSourceLanguageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEntriesSourceLanguageWordIdSentencesQueryKey(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
) {
  return ['entries', '/entries/{source_language}/{word_id}/sentences', params, params2] as const
}

export function getEntriesSourceLanguageWordIdSentencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntriesSourceLanguageWordIdSentencesQueryKey>
  >({
    queryKey: getEntriesSourceLanguageWordIdSentencesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entries(params)(params2)
        .sentences.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntriesSourceLanguageWordIdSentences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entries>[0],
  params2: () => Parameters<ReturnType<typeof client.entries>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntriesSourceLanguageWordIdSentencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEntriesSourceLanguageWordIdSentencesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEntriesSourceLangWordIdQueryKey(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
) {
  return ['entries', '/entries/{source_lang}/{word_id}', params, params2] as const
}

export function getEntriesSourceLangWordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntriesSourceLangWordIdQueryKey>
  >({
    queryKey: getEntriesSourceLangWordIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entries(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntriesSourceLangWordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entries>[0],
  params2: () => Parameters<ReturnType<typeof client.entries>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntriesSourceLangWordIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEntriesSourceLangWordIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEntriesSourceLangWordIdAntonymsQueryKey(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
) {
  return ['entries', '/entries/{source_lang}/{word_id}/antonyms', params, params2] as const
}

export function getEntriesSourceLangWordIdAntonymsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntriesSourceLangWordIdAntonymsQueryKey>
  >({
    queryKey: getEntriesSourceLangWordIdAntonymsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entries(params)(params2)
        .antonyms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntriesSourceLangWordIdAntonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entries>[0],
  params2: () => Parameters<ReturnType<typeof client.entries>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntriesSourceLangWordIdAntonymsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEntriesSourceLangWordIdAntonymsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEntriesSourceLangWordIdSynonymsQueryKey(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
) {
  return ['entries', '/entries/{source_lang}/{word_id}/synonyms', params, params2] as const
}

export function getEntriesSourceLangWordIdSynonymsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntriesSourceLangWordIdSynonymsQueryKey>
  >({
    queryKey: getEntriesSourceLangWordIdSynonymsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entries(params)(params2)
        .synonyms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntriesSourceLangWordIdSynonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entries>[0],
  params2: () => Parameters<ReturnType<typeof client.entries>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntriesSourceLangWordIdSynonymsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEntriesSourceLangWordIdSynonymsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEntriesSourceLangWordIdSynonymsAntonymsQueryKey(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
) {
  return ['entries', '/entries/{source_lang}/{word_id}/synonyms;antonyms', params, params2] as const
}

export function getEntriesSourceLangWordIdSynonymsAntonymsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntriesSourceLangWordIdSynonymsAntonymsQueryKey>
  >({
    queryKey: getEntriesSourceLangWordIdSynonymsAntonymsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entries(params)(params2)
        ['synonyms;antonyms'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntriesSourceLangWordIdSynonymsAntonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entries>[0],
  params2: () => Parameters<ReturnType<typeof client.entries>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntriesSourceLangWordIdSynonymsAntonymsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEntriesSourceLangWordIdSynonymsAntonymsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEntriesSourceLangWordIdFiltersQueryKey(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.entries>>>[0],
) {
  return [
    'entries',
    '/entries/{source_lang}/{word_id}/{filters}',
    params,
    params2,
    params3,
  ] as const
}

export function getEntriesSourceLangWordIdFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entries>[0],
  params2: Parameters<ReturnType<typeof client.entries>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.entries>>>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntriesSourceLangWordIdFiltersQueryKey>
  >({
    queryKey: getEntriesSourceLangWordIdFiltersQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entries(params)(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntriesSourceLangWordIdFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entries>[0],
  params2: () => Parameters<ReturnType<typeof client.entries>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.entries>>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntriesSourceLangWordIdFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEntriesSourceLangWordIdFiltersQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFiltersQueryKey() {
  return ['filters', '/filters'] as const
}

export function getFiltersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.get>>['error'], null>,
>(options: Parameters<typeof client.filters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.filters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFiltersQueryKey>
  >({
    queryKey: getFiltersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.filters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFilters<
  TData = Extract<Awaited<ReturnType<typeof client.filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.filters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.filters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFiltersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFiltersEndpointQueryKey(params: Parameters<typeof client.filters>[0]) {
  return ['filters', '/filters/{endpoint}', params] as const
}

export function getFiltersEndpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.filters>[0],
  options: Parameters<ReturnType<typeof client.filters>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFiltersEndpointQueryKey>
  >({
    queryKey: getFiltersEndpointQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .filters(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFiltersEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.filters>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFiltersEndpointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.filters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFiltersEndpointQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGrammaticalFeaturesSourceLanguageQueryKey(
  params: Parameters<typeof client.grammaticalFeatures>[0],
) {
  return ['grammaticalFeatures', '/grammaticalFeatures/{source_language}', params] as const
}

export function getGrammaticalFeaturesSourceLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grammaticalFeatures>[0],
  options: Parameters<ReturnType<typeof client.grammaticalFeatures>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrammaticalFeaturesSourceLanguageQueryKey>
  >({
    queryKey: getGrammaticalFeaturesSourceLanguageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grammaticalFeatures(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrammaticalFeaturesSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.grammaticalFeatures>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrammaticalFeaturesSourceLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.grammaticalFeatures>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGrammaticalFeaturesSourceLanguageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInflectionsSourceLangWordIdFiltersQueryKey(
  params: Parameters<typeof client.inflections>[0],
  params2: Parameters<ReturnType<typeof client.inflections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inflections>>>[0],
) {
  return [
    'inflections',
    '/inflections/{source_lang}/{word_id}/{filters}',
    params,
    params2,
    params3,
  ] as const
}

export function getInflectionsSourceLangWordIdFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.inflections>[0],
  params2: Parameters<ReturnType<typeof client.inflections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.inflections>>>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInflectionsSourceLangWordIdFiltersQueryKey>
  >({
    queryKey: getInflectionsSourceLangWordIdFiltersQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inflections(params)(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInflectionsSourceLangWordIdFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.inflections>[0],
  params2: () => Parameters<ReturnType<typeof client.inflections>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.inflections>>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInflectionsSourceLangWordIdFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInflectionsSourceLangWordIdFiltersQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getLanguagesQueryKey(options: Parameters<typeof client.languages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['languages', '/languages', keyArgs] as const
}

export function getLanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options: Parameters<typeof client.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLanguagesQueryKey>
  >({
    queryKey: getLanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLexicalcategoriesLanguageQueryKey(
  params: Parameters<typeof client.lexicalcategories>[0],
) {
  return ['lexicalcategories', '/lexicalcategories/{language}', params] as const
}

export function getLexicalcategoriesLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lexicalcategories>[0],
  options: Parameters<ReturnType<typeof client.lexicalcategories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLexicalcategoriesLanguageQueryKey>
  >({
    queryKey: getLexicalcategoriesLanguageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lexicalcategories(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLexicalcategoriesLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lexicalcategories>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLexicalcategoriesLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lexicalcategories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLexicalcategoriesLanguageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRegionsSourceLanguageQueryKey(params: Parameters<typeof client.regions>[0]) {
  return ['regions', '/regions/{source_language}', params] as const
}

export function getRegionsSourceLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options: Parameters<ReturnType<typeof client.regions>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionsSourceLanguageQueryKey>
  >({
    queryKey: getRegionsSourceLanguageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .regions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegionsSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.regions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegionsSourceLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.regions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRegionsSourceLanguageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRegistersSourceLanguageQueryKey(params: Parameters<typeof client.registers>[0]) {
  return ['registers', '/registers/{source_language}', params] as const
}

export function getRegistersSourceLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.registers>[0],
  options: Parameters<ReturnType<typeof client.registers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistersSourceLanguageQueryKey>
  >({
    queryKey: getRegistersSourceLanguageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistersSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.registers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistersSourceLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.registers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRegistersSourceLanguageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey(
  params: Parameters<typeof client.registers>[0],
  params2: Parameters<ReturnType<typeof client.registers>>[0],
) {
  return [
    'registers',
    '/registers/{source_register_language}/{target_register_language}',
    params,
    params2,
  ] as const
}

export function getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registers>[0],
  params2: Parameters<ReturnType<typeof client.registers>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.registers>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey>
  >({
    queryKey: getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registers(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistersSourceRegisterLanguageTargetRegisterLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registers>[0],
  params2: () => Parameters<ReturnType<typeof client.registers>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.registers>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSearchSourceLangQueryKey(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{source_lang}', params, keyArgs] as const
}

export function getSearchSourceLangQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchSourceLangQueryKey>
  >({
    queryKey: getSearchSourceLangQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .search(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSearchSourceLang<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.search>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchSourceLangQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchSourceLangQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey(
  params: Parameters<typeof client.stats.frequency.ngrams>[0],
  params2: Parameters<ReturnType<typeof client.stats.frequency.ngrams>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'stats',
    '/stats/frequency/ngrams/{source_lang}/{corpus}/{ngram-size}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.frequency.ngrams>[0],
  params2: Parameters<ReturnType<typeof client.stats.frequency.ngrams>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey>
  >({
    queryKey: getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.frequency
        .ngrams(params)(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStatsFrequencyNgramsSourceLangCorpusNgramSizeIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stats.frequency.ngrams>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.frequency.ngrams>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStatsFrequencyWordSourceLangIndexQueryKey(
  params: Parameters<typeof client.stats.frequency.word>[0],
  options: Parameters<ReturnType<typeof client.stats.frequency.word>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/frequency/word/{source_lang}/', params, keyArgs] as const
}

export function getStatsFrequencyWordSourceLangIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.frequency.word>[0],
  options: Parameters<ReturnType<typeof client.stats.frequency.word>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsFrequencyWordSourceLangIndexQueryKey>
  >({
    queryKey: getStatsFrequencyWordSourceLangIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.frequency
        .word(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStatsFrequencyWordSourceLangIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stats.frequency.word>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsFrequencyWordSourceLangIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.stats.frequency.word>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getStatsFrequencyWordSourceLangIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStatsFrequencyWordsSourceLangIndexQueryKey(
  params: Parameters<typeof client.stats.frequency.words>[0],
  options: Parameters<ReturnType<typeof client.stats.frequency.words>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/frequency/words/{source_lang}/', params, keyArgs] as const
}

export function getStatsFrequencyWordsSourceLangIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.frequency.words>[0],
  options: Parameters<ReturnType<typeof client.stats.frequency.words>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsFrequencyWordsSourceLangIndexQueryKey>
  >({
    queryKey: getStatsFrequencyWordsSourceLangIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.frequency
        .words(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStatsFrequencyWordsSourceLangIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stats.frequency.words>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsFrequencyWordsSourceLangIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.stats.frequency.words>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getStatsFrequencyWordsSourceLangIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordlistSourceLangFiltersAdvancedQueryKey(
  params: Parameters<typeof client.wordlist>[0],
  params2: Parameters<ReturnType<typeof client.wordlist>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wordlist',
    '/wordlist/{source_lang}/{filters_advanced}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWordlistSourceLangFiltersAdvancedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wordlist>[0],
  params2: Parameters<ReturnType<typeof client.wordlist>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordlistSourceLangFiltersAdvancedQueryKey>
  >({
    queryKey: getWordlistSourceLangFiltersAdvancedQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wordlist(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWordlistSourceLangFiltersAdvanced<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.wordlist>[0],
  params2: () => Parameters<ReturnType<typeof client.wordlist>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordlistSourceLangFiltersAdvancedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getWordlistSourceLangFiltersAdvancedQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getWordlistSourceLangFiltersBasicQueryKey(
  params: Parameters<typeof client.wordlist>[0],
  params2: Parameters<ReturnType<typeof client.wordlist>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wordlist', '/wordlist/{source_lang}/{filters_basic}', params, params2, keyArgs] as const
}

export function getWordlistSourceLangFiltersBasicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wordlist>[0],
  params2: Parameters<ReturnType<typeof client.wordlist>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordlistSourceLangFiltersBasicQueryKey>
  >({
    queryKey: getWordlistSourceLangFiltersBasicQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wordlist(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWordlistSourceLangFiltersBasic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.wordlist>[0],
  params2: () => Parameters<ReturnType<typeof client.wordlist>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordlistSourceLangFiltersBasicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getWordlistSourceLangFiltersBasicQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
