import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getClassificationInclusionsKey() {
  return ['classification_inclusions'] as const
}

export function getClassificationsKey() {
  return ['classifications'] as const
}

export function getCreditsKey() {
  return ['credits'] as const
}

export function getEpisodesKey() {
  return ['episodes'] as const
}

export function getImagesKey() {
  return ['images'] as const
}

export function getMediaAssetsKey() {
  return ['media_assets'] as const
}

export function getNetworksKey() {
  return ['networks'] as const
}

export function getPeopleKey() {
  return ['people'] as const
}

export function getSeasonsKey() {
  return ['seasons'] as const
}

export function getSeriesKey() {
  return ['series'] as const
}

export function getClassificationInclusionsQueryKey(
  options?: Parameters<typeof client.classification_inclusions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['classification_inclusions', '/classification_inclusions', keyArgs] as const
}

export function getClassificationInclusionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.classification_inclusions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classification_inclusions.get>>['error'], null>,
>(options?: Parameters<typeof client.classification_inclusions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.classification_inclusions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationInclusionsQueryKey>
  >({
    queryKey: getClassificationInclusionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classification_inclusions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationInclusions<
  TData = Extract<
    Awaited<ReturnType<typeof client.classification_inclusions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classification_inclusions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.classification_inclusions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationInclusionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classification_inclusions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassificationInclusionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassificationInclusions<
  TData = Extract<
    Awaited<ReturnType<typeof client.classification_inclusions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classification_inclusions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.classification_inclusions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationInclusionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classification_inclusions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassificationInclusionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClassificationInclusionsIdQueryKey(
  params: Parameters<typeof client.classification_inclusions>[0],
) {
  return ['classification_inclusions', '/classification_inclusions/{id}', params] as const
}

export function getClassificationInclusionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classification_inclusions>[0],
  options?: Parameters<ReturnType<typeof client.classification_inclusions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationInclusionsIdQueryKey>
  >({
    queryKey: getClassificationInclusionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classification_inclusions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationInclusionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classification_inclusions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationInclusionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classification_inclusions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationInclusionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationInclusionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classification_inclusions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classification_inclusions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationInclusionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classification_inclusions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationInclusionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassificationsQueryKey(
  options?: Parameters<typeof client.classifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['classifications', '/classifications', keyArgs] as const
}

export function getClassificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.classifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.get>>['error'], null>,
>(options?: Parameters<typeof client.classifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.classifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsQueryKey>
  >({
    queryKey: getClassificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassifications<
  TData = Extract<Awaited<ReturnType<typeof client.classifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.classifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassifications<
  TData = Extract<Awaited<ReturnType<typeof client.classifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.classifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClassificationsIdQueryKey(params: Parameters<typeof client.classifications>[0]) {
  return ['classifications', '/classifications/{id}', params] as const
}

export function getClassificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifications>[0],
  options?: Parameters<ReturnType<typeof client.classifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationsIdQueryKey>
  >({
    queryKey: getClassificationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassificationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassificationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCreditsQueryKey(options?: Parameters<typeof client.credits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credits', '/credits', keyArgs] as const
}

export function getCreditsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credits.get>>['error'], null>,
>(options?: Parameters<typeof client.credits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.credits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreditsQueryKey>
  >({
    queryKey: getCreditsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCredits<
  TData = Extract<Awaited<ReturnType<typeof client.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.credits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCredits<
  TData = Extract<Awaited<ReturnType<typeof client.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.credits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCreditsIdQueryKey(params: Parameters<typeof client.credits>[0]) {
  return ['credits', '/credits/{id}', params] as const
}

export function getCreditsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.credits>[0],
  options?: Parameters<ReturnType<typeof client.credits>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreditsIdQueryKey>
  >({
    queryKey: getCreditsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .credits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCreditsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.credits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreditsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreditsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.credits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreditsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpisodesQueryKey(options: Parameters<typeof client.episodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes', keyArgs] as const
}

export function getEpisodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.episodes.get>>['error'], null>,
>(options: Parameters<typeof client.episodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.episodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesQueryKey>
  >({
    queryKey: getEpisodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.episodes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEpisodes<
  TData = Extract<Awaited<ReturnType<typeof client.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.episodes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.episodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpisodes<
  TData = Extract<Awaited<ReturnType<typeof client.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.episodes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.episodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpisodesIdQueryKey(params: Parameters<typeof client.episodes>[0]) {
  return ['episodes', '/episodes/{id}', params] as const
}

export function getEpisodesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesIdQueryKey>
  >({
    queryKey: getEpisodesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpisodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpisodesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpisodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpisodesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpisodesIdNextSiblingQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options?: Parameters<ReturnType<typeof client.episodes>['next_sibling']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{id}/next_sibling', params, keyArgs] as const
}

export function getEpisodesIdNextSiblingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: Parameters<ReturnType<typeof client.episodes>['next_sibling']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesIdNextSiblingQueryKey>
  >({
    queryKey: getEpisodesIdNextSiblingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .next_sibling.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpisodesIdNextSibling<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdNextSiblingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.episodes>['next_sibling']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEpisodesIdNextSiblingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEpisodesIdNextSibling<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['next_sibling']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdNextSiblingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.episodes>['next_sibling']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEpisodesIdNextSiblingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEpisodesIdPreviousSiblingQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options?: Parameters<ReturnType<typeof client.episodes>['previous_sibling']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{id}/previous_sibling', params, keyArgs] as const
}

export function getEpisodesIdPreviousSiblingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: Parameters<ReturnType<typeof client.episodes>['previous_sibling']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesIdPreviousSiblingQueryKey>
  >({
    queryKey: getEpisodesIdPreviousSiblingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .previous_sibling.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpisodesIdPreviousSibling<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdPreviousSiblingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.episodes>['previous_sibling']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEpisodesIdPreviousSiblingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEpisodesIdPreviousSibling<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['previous_sibling']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdPreviousSiblingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.episodes>['previous_sibling']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEpisodesIdPreviousSiblingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getImagesQueryKey(options: Parameters<typeof client.images.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images', keyArgs] as const
}

export function getImagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(options: Parameters<typeof client.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesQueryKey>
  >({
    queryKey: getImagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImagesIdQueryKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{id}', params] as const
}

export function getImagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesIdQueryKey>
  >({
    queryKey: getImagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMediaAssetsQueryKey(options: Parameters<typeof client.media_assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media_assets', '/media_assets', keyArgs] as const
}

export function getMediaAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.media_assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media_assets.get>>['error'], null>,
>(options: Parameters<typeof client.media_assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.media_assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaAssetsQueryKey>
  >({
    queryKey: getMediaAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media_assets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMediaAssets<
  TData = Extract<Awaited<ReturnType<typeof client.media_assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media_assets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.media_assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMediaAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.media_assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMediaAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMediaAssets<
  TData = Extract<Awaited<ReturnType<typeof client.media_assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media_assets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.media_assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMediaAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.media_assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMediaAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMediaAssetsIdQueryKey(params: Parameters<typeof client.media_assets>[0]) {
  return ['media_assets', '/media_assets/{id}', params] as const
}

export function getMediaAssetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_assets>[0],
  options?: Parameters<ReturnType<typeof client.media_assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaAssetsIdQueryKey>
  >({
    queryKey: getMediaAssetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .media_assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media_assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMediaAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMediaAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media_assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media_assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMediaAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworksQueryKey(options?: Parameters<typeof client.networks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks', keyArgs] as const
}

export function getNetworksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(options?: Parameters<typeof client.networks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksQueryKey>
  >({
    queryKey: getNetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworksIdQueryKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{id}', params] as const
}

export function getNetworksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksIdQueryKey>
  >({
    queryKey: getNetworksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPeopleQueryKey(options?: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(options?: Parameters<typeof client.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleQueryKey>
  >({
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPeopleIdQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}', params] as const
}

export function getPeopleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdQueryKey>
  >({
    queryKey: getPeopleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPeopleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPeopleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSeasonsQueryKey(options?: Parameters<typeof client.seasons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seasons', '/seasons', keyArgs] as const
}

export function getSeasonsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.get>>['error'], null>,
>(options?: Parameters<typeof client.seasons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeasonsQueryKey>
  >({
    queryKey: getSeasonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.seasons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSeasons<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeasonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeasons<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeasonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSeasonsIdQueryKey(params: Parameters<typeof client.seasons>[0]) {
  return ['seasons', '/seasons/{id}', params] as const
}

export function getSeasonsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.seasons>[0],
  options?: Parameters<ReturnType<typeof client.seasons>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeasonsIdQueryKey>
  >({
    queryKey: getSeasonsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .seasons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSeasonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.seasons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeasonsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.seasons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeasonsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeasonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.seasons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.seasons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeasonsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.seasons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeasonsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSeriesQueryKey(options?: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(options?: Parameters<typeof client.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesQueryKey>
  >({
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSeriesIdQueryKey(params: Parameters<typeof client.series>[0]) {
  return ['series', '/series/{id}', params] as const
}

export function getSeriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdQueryKey>
  >({
    queryKey: getSeriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
