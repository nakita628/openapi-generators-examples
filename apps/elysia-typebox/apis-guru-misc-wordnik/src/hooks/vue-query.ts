import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getWordJsonKey() {
  return ['word.json'] as const
}

export function getWordsJsonKey() {
  return ['words.json'] as const
}

export function getWordJsonWordAudioQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/audio', toValue(params), keyArgs] as const
}

export function getWordJsonWordAudioQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordAudioQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).audio.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordAudio<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordAudioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordAudioQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).audio.get({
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

export function getWordJsonWordDefinitionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/definitions', toValue(params), keyArgs] as const
}

export function getWordJsonWordDefinitionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['definitions']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordDefinitionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).definitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordDefinitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordDefinitionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).definitions.get({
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

export function getWordJsonWordEtymologiesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['etymologies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/etymologies', toValue(params), keyArgs] as const
}

export function getWordJsonWordEtymologiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['etymologies']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordEtymologiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).etymologies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordEtymologies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordEtymologiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['etymologies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordEtymologiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).etymologies.get({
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

export function getWordJsonWordExamplesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/examples', toValue(params), keyArgs] as const
}

export function getWordJsonWordExamplesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['examples']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordExamplesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordExamplesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordExamplesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).examples.get({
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

export function getWordJsonWordFrequencyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['frequency']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/frequency', toValue(params), keyArgs] as const
}

export function getWordJsonWordFrequencyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['frequency']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordFrequencyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).frequency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordFrequency<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordFrequencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['frequency']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordFrequencyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).frequency.get({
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

export function getWordJsonWordHyphenationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/hyphenation', toValue(params), keyArgs] as const
}

export function getWordJsonWordHyphenationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordHyphenationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).hyphenation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordHyphenation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordHyphenationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordHyphenationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).hyphenation.get({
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

export function getWordJsonWordPhrasesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['phrases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/phrases', toValue(params), keyArgs] as const
}

export function getWordJsonWordPhrasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['phrases']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordPhrasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).phrases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordPhrases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordPhrasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['phrases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordPhrasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).phrases.get({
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

export function getWordJsonWordPronunciationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/pronunciations', toValue(params), keyArgs] as const
}

export function getWordJsonWordPronunciationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordPronunciationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).pronunciations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordPronunciations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordPronunciationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordPronunciationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).pronunciations.get({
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

export function getWordJsonWordRelatedWordsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/relatedWords', toValue(params), keyArgs] as const
}

export function getWordJsonWordRelatedWordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordRelatedWordsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).relatedWords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordRelatedWords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordRelatedWordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordRelatedWordsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).relatedWords.get({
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

export function getWordJsonWordScrabbleScoreQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
) {
  return ['word.json', '/word.json/{word}/scrabbleScore', toValue(params)] as const
}

export function getWordJsonWordScrabbleScoreQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordScrabbleScoreQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).scrabbleScore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordScrabbleScore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordScrabbleScoreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordScrabbleScoreQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).scrabbleScore.get({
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

export function getWordJsonWordTopExampleQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['topExample']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/topExample', toValue(params), keyArgs] as const
}

export function getWordJsonWordTopExampleQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['word.json']>['topExample']['get']>[0],
) {
  return {
    queryKey: computed(() => getWordJsonWordTopExampleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['word.json'](toValue(params)).topExample.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordJsonWordTopExample<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['word.json']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordJsonWordTopExampleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['topExample']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordJsonWordTopExampleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['word.json'](toValue(params)).topExample.get({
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

export function getWordsJsonRandomWordQueryKey(
  options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/randomWord', keyArgs] as const
}

export function getWordsJsonRandomWordQueryOptions(
  options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0],
) {
  return {
    queryKey: getWordsJsonRandomWordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['words.json'].randomWord.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordsJsonRandomWord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordsJsonRandomWordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWordsJsonRandomWordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['words.json'].randomWord.get({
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

export function getWordsJsonRandomWordsQueryKey(
  options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/randomWords', keyArgs] as const
}

export function getWordsJsonRandomWordsQueryOptions(
  options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0],
) {
  return {
    queryKey: getWordsJsonRandomWordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['words.json'].randomWords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordsJsonRandomWords<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordsJsonRandomWordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWordsJsonRandomWordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['words.json'].randomWords.get({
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

export function getWordsJsonReverseDictionaryQueryKey(
  options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/reverseDictionary', keyArgs] as const
}

export function getWordsJsonReverseDictionaryQueryOptions(
  options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0],
) {
  return {
    queryKey: getWordsJsonReverseDictionaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['words.json'].reverseDictionary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordsJsonReverseDictionary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordsJsonReverseDictionaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWordsJsonReverseDictionaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['words.json'].reverseDictionary.get({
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

export function getWordsJsonSearchQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['words.json']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['words.json']['search']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/search/{query}', toValue(params), keyArgs] as const
}

export function getWordsJsonSearchQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['words.json']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['words.json']['search']>['get']>[0],
) {
  return {
    queryKey: computed(() => getWordsJsonSearchQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['words.json']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWordsJsonSearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['words.json']['search']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordsJsonSearchQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['words.json']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWordsJsonSearchQueryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['words.json']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWordsJsonWordOfTheDayQueryKey(
  options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/wordOfTheDay', keyArgs] as const
}

export function getWordsJsonWordOfTheDayQueryOptions(
  options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0],
) {
  return {
    queryKey: getWordsJsonWordOfTheDayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['words.json'].wordOfTheDay.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWordsJsonWordOfTheDay<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWordsJsonWordOfTheDayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWordsJsonWordOfTheDayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['words.json'].wordOfTheDay.get({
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
