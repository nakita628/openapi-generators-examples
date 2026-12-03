import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getWordJsonKey() {
  return ['word.json'] as const
}

export function getWordsJsonKey() {
  return ['words.json'] as const
}

export function getWordJsonWordAudioQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/audio', params, keyArgs] as const
}

export function getWordJsonWordAudioQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordAudioQueryKey>
  >({
    queryKey: getWordJsonWordAudioQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).audio.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordAudio<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordAudioQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWordJsonWordAudioQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getWordJsonWordDefinitionsQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/definitions', params, keyArgs] as const
}

export function getWordJsonWordDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['definitions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordDefinitionsQueryKey>
  >({
    queryKey: getWordJsonWordDefinitionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).definitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordDefinitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordDefinitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['definitions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordDefinitionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordEtymologiesQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['etymologies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/etymologies', params, keyArgs] as const
}

export function getWordJsonWordEtymologiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['etymologies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordEtymologiesQueryKey>
  >({
    queryKey: getWordJsonWordEtymologiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).etymologies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordEtymologies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordEtymologiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['etymologies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordEtymologiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordExamplesQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/examples', params, keyArgs] as const
}

export function getWordJsonWordExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['examples']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordExamplesQueryKey>
  >({
    queryKey: getWordJsonWordExamplesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordExamplesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['examples']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordExamplesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordFrequencyQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['frequency']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/frequency', params, keyArgs] as const
}

export function getWordJsonWordFrequencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['frequency']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordFrequencyQueryKey>
  >({
    queryKey: getWordJsonWordFrequencyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).frequency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordFrequency<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordFrequencyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['frequency']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordFrequencyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordHyphenationQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/hyphenation', params, keyArgs] as const
}

export function getWordJsonWordHyphenationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordHyphenationQueryKey>
  >({
    queryKey: getWordJsonWordHyphenationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).hyphenation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordHyphenation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordHyphenationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordHyphenationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordPhrasesQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['phrases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/phrases', params, keyArgs] as const
}

export function getWordJsonWordPhrasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['phrases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordPhrasesQueryKey>
  >({
    queryKey: getWordJsonWordPhrasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).phrases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordPhrases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordPhrasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['phrases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordPhrasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordPronunciationsQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/pronunciations', params, keyArgs] as const
}

export function getWordJsonWordPronunciationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordPronunciationsQueryKey>
  >({
    queryKey: getWordJsonWordPronunciationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).pronunciations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordPronunciations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordPronunciationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordPronunciationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordRelatedWordsQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/relatedWords', params, keyArgs] as const
}

export function getWordJsonWordRelatedWordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordRelatedWordsQueryKey>
  >({
    queryKey: getWordJsonWordRelatedWordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).relatedWords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordRelatedWords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordRelatedWordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordRelatedWordsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordScrabbleScoreQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
) {
  return ['word.json', '/word.json/{word}/scrabbleScore', params] as const
}

export function getWordJsonWordScrabbleScoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordScrabbleScoreQueryKey>
  >({
    queryKey: getWordJsonWordScrabbleScoreQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).scrabbleScore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordScrabbleScore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordScrabbleScoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordScrabbleScoreQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordJsonWordTopExampleQueryKey(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['topExample']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['word.json', '/word.json/{word}/topExample', params, keyArgs] as const
}

export function getWordJsonWordTopExampleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['word.json']>[0],
  options?: Parameters<ReturnType<(typeof client)['word.json']>['topExample']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordJsonWordTopExampleQueryKey>
  >({
    queryKey: getWordJsonWordTopExampleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['word.json'](params).topExample.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordJsonWordTopExample<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['word.json']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordJsonWordTopExampleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['topExample']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordJsonWordTopExampleQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordsJsonRandomWordQueryKey(
  options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/randomWord', keyArgs] as const
}

export function getWordsJsonRandomWordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordsJsonRandomWordQueryKey>
  >({
    queryKey: getWordsJsonRandomWordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['words.json'].randomWord.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordsJsonRandomWord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordsJsonRandomWordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWordsJsonRandomWordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWordsJsonRandomWordsQueryKey(
  options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/randomWords', keyArgs] as const
}

export function getWordsJsonRandomWordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordsJsonRandomWordsQueryKey>
  >({
    queryKey: getWordsJsonRandomWordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['words.json'].randomWords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordsJsonRandomWords<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordsJsonRandomWordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWordsJsonRandomWordsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWordsJsonReverseDictionaryQueryKey(
  options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/reverseDictionary', keyArgs] as const
}

export function getWordsJsonReverseDictionaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordsJsonReverseDictionaryQueryKey>
  >({
    queryKey: getWordsJsonReverseDictionaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['words.json'].reverseDictionary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordsJsonReverseDictionary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordsJsonReverseDictionaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWordsJsonReverseDictionaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWordsJsonSearchQueryQueryKey(
  params: Parameters<(typeof client)['words.json']['search']>[0],
  options?: Parameters<ReturnType<(typeof client)['words.json']['search']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/search/{query}', params, keyArgs] as const
}

export function getWordsJsonSearchQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['words.json']['search']>[0],
  options?: Parameters<ReturnType<(typeof client)['words.json']['search']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordsJsonSearchQueryQueryKey>
  >({
    queryKey: getWordsJsonSearchQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['words.json']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWordsJsonSearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['words.json']['search']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordsJsonSearchQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['words.json']['search']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWordsJsonSearchQueryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWordsJsonWordOfTheDayQueryKey(
  options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['words.json', '/words.json/wordOfTheDay', keyArgs] as const
}

export function getWordsJsonWordOfTheDayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWordsJsonWordOfTheDayQueryKey>
  >({
    queryKey: getWordsJsonWordOfTheDayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['words.json'].wordOfTheDay.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWordsJsonWordOfTheDay<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWordsJsonWordOfTheDayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWordsJsonWordOfTheDayQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
