import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
) {
  return [
    'domains',
    '/domains/{source_domains_language}/{target_domains_language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsSourceDomainsLanguageTargetDomainsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDomainsSourceDomainsLanguageTargetDomainsLanguageQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsSourceLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{source_language}', toValue(params)] as const
}

export function getDomainsSourceLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsSourceLanguageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsSourceLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsSourceLanguageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntriesSourceLanguageWordIdSentencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
) {
  return [
    'entries',
    '/entries/{source_language}/{word_id}/sentences',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEntriesSourceLanguageWordIdSentencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>[0],
) {
  return {
    queryKey: computed(() => getEntriesSourceLanguageWordIdSentencesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .entries(toValue(params))(toValue(params2))
        .sentences.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntriesSourceLanguageWordIdSentences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntriesSourceLanguageWordIdSentencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['sentences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntriesSourceLanguageWordIdSentencesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .entries(toValue(params))(toValue(params2))
          .sentences.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntriesSourceLangWordIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
) {
  return ['entries', '/entries/{source_lang}/{word_id}', toValue(params), toValue(params2)] as const
}

export function getEntriesSourceLangWordIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntriesSourceLangWordIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .entries(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntriesSourceLangWordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntriesSourceLangWordIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntriesSourceLangWordIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .entries(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntriesSourceLangWordIdAntonymsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
) {
  return [
    'entries',
    '/entries/{source_lang}/{word_id}/antonyms',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEntriesSourceLangWordIdAntonymsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>[0],
) {
  return {
    queryKey: computed(() => getEntriesSourceLangWordIdAntonymsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .entries(toValue(params))(toValue(params2))
        .antonyms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntriesSourceLangWordIdAntonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntriesSourceLangWordIdAntonymsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['antonyms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntriesSourceLangWordIdAntonymsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .entries(toValue(params))(toValue(params2))
          .antonyms.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntriesSourceLangWordIdSynonymsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
) {
  return [
    'entries',
    '/entries/{source_lang}/{word_id}/synonyms',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEntriesSourceLangWordIdSynonymsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>[0],
) {
  return {
    queryKey: computed(() => getEntriesSourceLangWordIdSynonymsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .entries(toValue(params))(toValue(params2))
        .synonyms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntriesSourceLangWordIdSynonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntriesSourceLangWordIdSynonymsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.entries>>['synonyms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntriesSourceLangWordIdSynonymsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .entries(toValue(params))(toValue(params2))
          .synonyms.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntriesSourceLangWordIdSynonymsAntonymsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
) {
  return [
    'entries',
    '/entries/{source_lang}/{word_id}/synonyms;antonyms',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEntriesSourceLangWordIdSynonymsAntonymsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>[0],
) {
  return {
    queryKey: computed(() => getEntriesSourceLangWordIdSynonymsAntonymsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .entries(toValue(params))(toValue(params2))
        ['synonyms;antonyms'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntriesSourceLangWordIdSynonymsAntonyms<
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
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEntriesSourceLangWordIdSynonymsAntonymsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.entries>>['synonyms;antonyms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntriesSourceLangWordIdSynonymsAntonymsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .entries(toValue(params))(toValue(params2))
          ['synonyms;antonyms'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntriesSourceLangWordIdFiltersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.entries>>>[0]>,
) {
  return [
    'entries',
    '/entries/{source_lang}/{word_id}/{filters}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getEntriesSourceLangWordIdFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.entries>>>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntriesSourceLangWordIdFiltersQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .entries(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntriesSourceLangWordIdFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.entries>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.entries>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntriesSourceLangWordIdFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.entries>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntriesSourceLangWordIdFiltersQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .entries(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFiltersQueryKey() {
  return ['filters', '/filters'] as const
}

export function getFiltersQueryOptions(options: Parameters<typeof client.filters.get>[0]) {
  return {
    queryKey: getFiltersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.filters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFilters<
  TData = Extract<Awaited<ReturnType<typeof client.filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.filters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.filters.get>>, { error: null }>['data'],
          ReturnType<typeof getFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.filters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFiltersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.filters.get({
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

export function getFiltersEndpointQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.filters>[0]>,
) {
  return ['filters', '/filters/{endpoint}', toValue(params)] as const
}

export function getFiltersEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.filters>[0]>,
  options: Parameters<ReturnType<typeof client.filters>['get']>[0],
) {
  return {
    queryKey: computed(() => getFiltersEndpointQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .filters(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFiltersEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.filters>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFiltersEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFiltersEndpointQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .filters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrammaticalFeaturesSourceLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grammaticalFeatures>[0]>,
) {
  return ['grammaticalFeatures', '/grammaticalFeatures/{source_language}', toValue(params)] as const
}

export function getGrammaticalFeaturesSourceLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grammaticalFeatures>[0]>,
  options: Parameters<ReturnType<typeof client.grammaticalFeatures>['get']>[0],
) {
  return {
    queryKey: computed(() => getGrammaticalFeaturesSourceLanguageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grammaticalFeatures(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrammaticalFeaturesSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grammaticalFeatures>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grammaticalFeatures>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGrammaticalFeaturesSourceLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.grammaticalFeatures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGrammaticalFeaturesSourceLanguageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grammaticalFeatures(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInflectionsSourceLangWordIdFiltersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inflections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inflections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.inflections>>>[0]>,
) {
  return [
    'inflections',
    '/inflections/{source_lang}/{word_id}/{filters}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getInflectionsSourceLangWordIdFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inflections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inflections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.inflections>>>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getInflectionsSourceLangWordIdFiltersQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inflections(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInflectionsSourceLangWordIdFilters<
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
  params: MaybeRefOrGetter<Parameters<typeof client.inflections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.inflections>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.inflections>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInflectionsSourceLangWordIdFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.inflections>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInflectionsSourceLangWordIdFiltersQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inflections(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLanguagesQueryKey(options: Parameters<typeof client.languages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['languages', '/languages', keyArgs] as const
}

export function getLanguagesQueryOptions(options: Parameters<typeof client.languages.get>[0]) {
  return {
    queryKey: getLanguagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          ReturnType<typeof getLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLanguagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.languages.get({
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

export function getLexicalcategoriesLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lexicalcategories>[0]>,
) {
  return ['lexicalcategories', '/lexicalcategories/{language}', toValue(params)] as const
}

export function getLexicalcategoriesLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lexicalcategories>[0]>,
  options: Parameters<ReturnType<typeof client.lexicalcategories>['get']>[0],
) {
  return {
    queryKey: computed(() => getLexicalcategoriesLanguageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lexicalcategories(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLexicalcategoriesLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lexicalcategories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lexicalcategories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLexicalcategoriesLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lexicalcategories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLexicalcategoriesLanguageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lexicalcategories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegionsSourceLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
) {
  return ['regions', '/regions/{source_language}', toValue(params)] as const
}

export function getRegionsSourceLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options: Parameters<ReturnType<typeof client.regions>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegionsSourceLanguageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .regions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegionsSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegionsSourceLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegionsSourceLanguageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .regions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistersSourceLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registers>[0]>,
) {
  return ['registers', '/registers/{source_language}', toValue(params)] as const
}

export function getRegistersSourceLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registers>[0]>,
  options: Parameters<ReturnType<typeof client.registers>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistersSourceLanguageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistersSourceLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistersSourceLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.registers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistersSourceLanguageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registers>>[0]>,
) {
  return [
    'registers',
    '/registers/{source_register_language}/{target_register_language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registers>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.registers>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registers(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistersSourceRegisterLanguageTargetRegisterLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registers>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.registers>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.registers>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRegistersSourceRegisterLanguageTargetRegisterLanguageQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registers(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchSourceLangQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{source_lang}', toValue(params), keyArgs] as const
}

export function getSearchSourceLangQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchSourceLangQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .search(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchSourceLang<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchSourceLangQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchSourceLangQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.ngrams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.frequency.ngrams>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'stats',
    '/stats/frequency/ngrams/{source_lang}/{corpus}/{ngram-size}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.ngrams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.frequency.ngrams>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.frequency
        .ngrams(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsFrequencyNgramsSourceLangCorpusNgramSizeIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.ngrams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.frequency.ngrams>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.frequency.ngrams>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.frequency
          .ngrams(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsFrequencyWordSourceLangIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.word>[0]>,
  options: Parameters<ReturnType<typeof client.stats.frequency.word>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/frequency/word/{source_lang}/', toValue(params), keyArgs] as const
}

export function getStatsFrequencyWordSourceLangIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.word>[0]>,
  options: Parameters<ReturnType<typeof client.stats.frequency.word>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsFrequencyWordSourceLangIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.frequency
        .word(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsFrequencyWordSourceLangIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.word>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats.frequency.word>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsFrequencyWordSourceLangIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.stats.frequency.word>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsFrequencyWordSourceLangIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.frequency
          .word(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsFrequencyWordsSourceLangIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.words>[0]>,
  options: Parameters<ReturnType<typeof client.stats.frequency.words>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/frequency/words/{source_lang}/', toValue(params), keyArgs] as const
}

export function getStatsFrequencyWordsSourceLangIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.words>[0]>,
  options: Parameters<ReturnType<typeof client.stats.frequency.words>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsFrequencyWordsSourceLangIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.frequency
        .words(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsFrequencyWordsSourceLangIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.frequency.words>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats.frequency.words>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsFrequencyWordsSourceLangIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.stats.frequency.words>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getStatsFrequencyWordsSourceLangIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.frequency
          .words(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWordlistSourceLangFiltersAdvancedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wordlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wordlist>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wordlist',
    '/wordlist/{source_lang}/{filters_advanced}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWordlistSourceLangFiltersAdvancedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wordlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wordlist>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWordlistSourceLangFiltersAdvancedQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wordlist(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWordlistSourceLangFiltersAdvanced<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wordlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wordlist>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordlistSourceLangFiltersAdvancedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWordlistSourceLangFiltersAdvancedQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wordlist(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWordlistSourceLangFiltersBasicQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wordlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wordlist>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wordlist',
    '/wordlist/{source_lang}/{filters_basic}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWordlistSourceLangFiltersBasicQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wordlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wordlist>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0],
) {
  return {
    queryKey: computed(() => getWordlistSourceLangFiltersBasicQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wordlist(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWordlistSourceLangFiltersBasic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wordlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wordlist>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.wordlist>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordlistSourceLangFiltersBasicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.wordlist>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWordlistSourceLangFiltersBasicQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wordlist(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
