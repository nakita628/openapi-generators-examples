import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiChapterChapterNumberQueryKey(
  params: Parameters<typeof client.api.Chapter>[0],
) {
  return ['api', '/api/Chapter/{chapterNumber}', params] as const
}

export function getApiChapterChapterNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Chapter>[0],
  options?: Parameters<ReturnType<typeof client.api.Chapter>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiChapterChapterNumberQueryKey>
  >({
    queryKey: getApiChapterChapterNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Chapter(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiChapterChapterNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Chapter>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiChapterChapterNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Chapter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiChapterChapterNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiChapterChapterNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Chapter>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiChapterChapterNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Chapter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiChapterChapterNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiIndexTermBrowseQueryKey(
  options?: Parameters<typeof client.api.IndexTerm.browse.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/IndexTerm/browse', keyArgs] as const
}

export function getApiIndexTermBrowseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>['error'], null>,
>(options?: Parameters<typeof client.api.IndexTerm.browse.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiIndexTermBrowseQueryKey>
  >({
    queryKey: getApiIndexTermBrowseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.IndexTerm.browse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIndexTermBrowse<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIndexTermBrowseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.IndexTerm.browse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIndexTermBrowseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIndexTermBrowse<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIndexTermBrowseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.IndexTerm.browse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIndexTermBrowseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiIndexTermIndexTermIdQueryKey(
  params: Parameters<typeof client.api.IndexTerm>[0],
) {
  return ['api', '/api/IndexTerm/{indexTermId}', params] as const
}

export function getApiIndexTermIndexTermIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.IndexTerm>[0],
  options?: Parameters<ReturnType<typeof client.api.IndexTerm>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIndexTermIndexTermIdQueryKey>
  >({
    queryKey: getApiIndexTermIndexTermIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .IndexTerm(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiIndexTermIndexTermId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.IndexTerm>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIndexTermIndexTermIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.IndexTerm>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiIndexTermIndexTermIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiIndexTermIndexTermId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.IndexTerm>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIndexTermIndexTermIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.IndexTerm>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiIndexTermIndexTermIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPartQueryKey() {
  return ['api', '/api/Part'] as const
}

export function getApiPartQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Part.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Part.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPartQueryKey>
  >({
    queryKey: getApiPartQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Part.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPart<
  TData = Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Part.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Part.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPartQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPart<
  TData = Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Part.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Part.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPartQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPartPartNumberQueryKey(params: Parameters<typeof client.api.Part>[0]) {
  return ['api', '/api/Part/{partNumber}', params] as const
}

export function getApiPartPartNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Part>[0],
  options?: Parameters<ReturnType<typeof client.api.Part>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPartPartNumberQueryKey>
  >({
    queryKey: getApiPartPartNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Part(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPartPartNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Part>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartPartNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Part>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPartPartNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPartPartNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Part>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartPartNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Part>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPartPartNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSearchIndexTermSearchResultsSearchTermQueryKey(
  params: Parameters<typeof client.api.Search.IndexTermSearchResults>[0],
  options?: Parameters<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Search/IndexTermSearchResults/{searchTerm}', params, keyArgs] as const
}

export function getApiSearchIndexTermSearchResultsSearchTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.IndexTermSearchResults>[0],
  options?: Parameters<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSearchIndexTermSearchResultsSearchTermQueryKey>
  >({
    queryKey: getApiSearchIndexTermSearchResultsSearchTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Search.IndexTermSearchResults(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSearchIndexTermSearchResultsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.IndexTermSearchResults>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchIndexTermSearchResultsSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSearchIndexTermSearchResultsSearchTermQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSearchIndexTermSearchResultsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.IndexTermSearchResults>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchIndexTermSearchResultsSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSearchIndexTermSearchResultsSearchTermQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSearchParagraphReferenceQueryKey(
  params: Parameters<typeof client.api.Search.Paragraph>[0],
) {
  return ['api', '/api/Search/Paragraph/{reference}', params] as const
}

export function getApiSearchParagraphReferenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.Paragraph>[0],
  options?: Parameters<ReturnType<typeof client.api.Search.Paragraph>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSearchParagraphReferenceQueryKey>
  >({
    queryKey: getApiSearchParagraphReferenceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Search.Paragraph(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSearchParagraphReference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.Paragraph>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchParagraphReferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.Paragraph>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSearchParagraphReferenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSearchParagraphReference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.Paragraph>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchParagraphReferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.Paragraph>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSearchParagraphReferenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSearchParagraphSearchResultsSearchTermQueryKey(
  params: Parameters<typeof client.api.Search.ParagraphSearchResults>[0],
  options?: Parameters<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Search/ParagraphSearchResults/{searchTerm}', params, keyArgs] as const
}

export function getApiSearchParagraphSearchResultsSearchTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.ParagraphSearchResults>[0],
  options?: Parameters<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSearchParagraphSearchResultsSearchTermQueryKey>
  >({
    queryKey: getApiSearchParagraphSearchResultsSearchTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Search.ParagraphSearchResults(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSearchParagraphSearchResultsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.ParagraphSearchResults>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchParagraphSearchResultsSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSearchParagraphSearchResultsSearchTermQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSearchParagraphSearchResultsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.ParagraphSearchResults>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchParagraphSearchResultsSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSearchParagraphSearchResultsSearchTermQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSearchSectionSearchResultsSearchTermQueryKey(
  params: Parameters<typeof client.api.Search.SectionSearchResults>[0],
  options?: Parameters<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Search/SectionSearchResults/{searchTerm}', params, keyArgs] as const
}

export function getApiSearchSectionSearchResultsSearchTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.SectionSearchResults>[0],
  options?: Parameters<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSearchSectionSearchResultsSearchTermQueryKey>
  >({
    queryKey: getApiSearchSectionSearchResultsSearchTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Search.SectionSearchResults(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSearchSectionSearchResultsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.SectionSearchResults>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchSectionSearchResultsSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSearchSectionSearchResultsSearchTermQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSearchSectionSearchResultsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Search.SectionSearchResults>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSearchSectionSearchResultsSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSearchSectionSearchResultsSearchTermQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSectionSectionIdQueryKey(params: Parameters<typeof client.api.Section>[0]) {
  return ['api', '/api/Section/{sectionId}', params] as const
}

export function getApiSectionSectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Section>[0],
  options?: Parameters<ReturnType<typeof client.api.Section>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSectionSectionIdQueryKey>
  >({
    queryKey: getApiSectionSectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Section(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSectionSectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Section>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSectionSectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Section>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSectionSectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSectionSectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Section>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSectionSectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Section>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSectionSectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
