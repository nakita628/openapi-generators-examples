import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordAudioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWordJsonWordAudioQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWordJsonWordAudio<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['audio']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordAudioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['audio']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWordJsonWordAudioQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordDefinitionsQueryKey>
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
      ...getWordJsonWordDefinitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordDefinitions<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordDefinitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordEtymologiesQueryKey>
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
      ...getWordJsonWordEtymologiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordEtymologies<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['etymologies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordEtymologiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['etymologies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordEtymologiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordExamplesQueryKey>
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
      ...getWordJsonWordExamplesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordExamples<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordExamplesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordFrequencyQueryKey>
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
      ...getWordJsonWordFrequencyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordFrequency<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['frequency']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordFrequencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['frequency']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordFrequencyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordHyphenationQueryKey>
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
      ...getWordJsonWordHyphenationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordHyphenation<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordHyphenationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['hyphenation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordHyphenationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordPhrasesQueryKey>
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
      ...getWordJsonWordPhrasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordPhrases<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['phrases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordPhrasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['phrases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordPhrasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordPronunciationsQueryKey>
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
      ...getWordJsonWordPronunciationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordPronunciations<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordPronunciationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['pronunciations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordPronunciationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordRelatedWordsQueryKey>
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
      ...getWordJsonWordRelatedWordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordRelatedWords<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordRelatedWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['relatedWords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordRelatedWordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordScrabbleScoreQueryKey>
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
      ...getWordJsonWordScrabbleScoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordScrabbleScore<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordScrabbleScoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['scrabbleScore']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordScrabbleScoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['word.json']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordTopExampleQueryKey>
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
      ...getWordJsonWordTopExampleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordJsonWordTopExample<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['word.json']>['topExample']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordJsonWordTopExampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['word.json']>['topExample']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordJsonWordTopExampleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonRandomWordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWordsJsonRandomWordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWordsJsonRandomWord<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['randomWord']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonRandomWordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWord']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWordsJsonRandomWordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonRandomWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWordsJsonRandomWordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWordsJsonRandomWords<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['randomWords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonRandomWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['randomWords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWordsJsonRandomWordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonReverseDictionaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWordsJsonReverseDictionaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWordsJsonReverseDictionary<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['reverseDictionary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonReverseDictionaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['words.json']['reverseDictionary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWordsJsonReverseDictionaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<(typeof client)['words.json']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonSearchQueryQueryKey>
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
      ...getWordsJsonSearchQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWordsJsonSearchQuery<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['words.json']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonSearchQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['words.json']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWordsJsonSearchQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonWordOfTheDayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWordsJsonWordOfTheDayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWordsJsonWordOfTheDay<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['words.json']['wordOfTheDay']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWordsJsonWordOfTheDayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['words.json']['wordOfTheDay']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWordsJsonWordOfTheDayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
