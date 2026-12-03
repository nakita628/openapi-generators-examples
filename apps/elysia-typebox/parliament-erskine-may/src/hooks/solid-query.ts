import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createApiChapterChapterNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Chapter>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiChapterChapterNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Chapter>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiChapterChapterNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiIndexTermBrowse<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiIndexTermBrowseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.IndexTerm.browse.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiIndexTermBrowseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiIndexTermIndexTermId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.IndexTerm>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiIndexTermIndexTermIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.IndexTerm>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiIndexTermIndexTermIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPart<
  TData = Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Part.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPartQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Part.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPartQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPartPartNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Part>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPartPartNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Part>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPartPartNumberQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiSearchIndexTermSearchResultsSearchTerm<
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
  params: () => Parameters<typeof client.api.Search.IndexTermSearchResults>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSearchIndexTermSearchResultsSearchTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSearchIndexTermSearchResultsSearchTermQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSearchParagraphReference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Search.Paragraph>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSearchParagraphReferenceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.Paragraph>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSearchParagraphReferenceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiSearchParagraphSearchResultsSearchTerm<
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
  params: () => Parameters<typeof client.api.Search.ParagraphSearchResults>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSearchParagraphSearchResultsSearchTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSearchParagraphSearchResultsSearchTermQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSearchSectionSearchResultsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Search.SectionSearchResults>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSearchSectionSearchResultsSearchTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSearchSectionSearchResultsSearchTermQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSectionSectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Section>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSectionSectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Section>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSectionSectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
