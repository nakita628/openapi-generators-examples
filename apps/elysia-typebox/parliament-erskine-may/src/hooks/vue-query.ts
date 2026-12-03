import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiChapterChapterNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Chapter>[0]>,
) {
  return ['api', '/api/Chapter/{chapterNumber}', toValue(params)] as const
}

export function getApiChapterChapterNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Chapter>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Chapter>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiChapterChapterNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Chapter(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Chapter>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Chapter>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiChapterChapterNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiChapterChapterNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Chapter(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiIndexTermBrowseQueryOptions(
  options?: Parameters<typeof client.api.IndexTerm.browse.get>[0],
) {
  return {
    queryKey: getApiIndexTermBrowseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.IndexTerm.browse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.IndexTerm.browse.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiIndexTermBrowseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.IndexTerm.browse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiIndexTermBrowseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.IndexTerm.browse.get({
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

export function getApiIndexTermIndexTermIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.IndexTerm>[0]>,
) {
  return ['api', '/api/IndexTerm/{indexTermId}', toValue(params)] as const
}

export function getApiIndexTermIndexTermIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.IndexTerm>[0]>,
  options?: Parameters<ReturnType<typeof client.api.IndexTerm>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiIndexTermIndexTermIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .IndexTerm(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.IndexTerm>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.IndexTerm>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiIndexTermIndexTermIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiIndexTermIndexTermIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .IndexTerm(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPartQueryKey() {
  return ['api', '/api/Part'] as const
}

export function getApiPartQueryOptions(options?: Parameters<typeof client.api.Part.get>[0]) {
  return {
    queryKey: getApiPartQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Part.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPart<
  TData = Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Part.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Part.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPartQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Part.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPartQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Part.get({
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

export function getApiPartPartNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Part>[0]>,
) {
  return ['api', '/api/Part/{partNumber}', toValue(params)] as const
}

export function getApiPartPartNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Part>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Part>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPartPartNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Part(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPartPartNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Part>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Part>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPartPartNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Part>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPartPartNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Part(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSearchIndexTermSearchResultsSearchTermQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.IndexTermSearchResults>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Search/IndexTermSearchResults/{searchTerm}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiSearchIndexTermSearchResultsSearchTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.IndexTermSearchResults>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSearchIndexTermSearchResultsSearchTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Search.IndexTermSearchResults(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.IndexTermSearchResults>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.IndexTermSearchResults>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSearchIndexTermSearchResultsSearchTermQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiSearchIndexTermSearchResultsSearchTermQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Search.IndexTermSearchResults(toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSearchParagraphReferenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.Paragraph>[0]>,
) {
  return ['api', '/api/Search/Paragraph/{reference}', toValue(params)] as const
}

export function getApiSearchParagraphReferenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.Paragraph>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Search.Paragraph>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSearchParagraphReferenceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Search.Paragraph(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.Paragraph>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.Paragraph>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSearchParagraphReferenceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiSearchParagraphReferenceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Search.Paragraph(toValue(params)).get({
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

export function getApiSearchParagraphSearchResultsSearchTermQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.ParagraphSearchResults>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/Search/ParagraphSearchResults/{searchTerm}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiSearchParagraphSearchResultsSearchTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.ParagraphSearchResults>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSearchParagraphSearchResultsSearchTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Search.ParagraphSearchResults(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.ParagraphSearchResults>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.ParagraphSearchResults>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSearchParagraphSearchResultsSearchTermQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiSearchParagraphSearchResultsSearchTermQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Search.ParagraphSearchResults(toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSearchSectionSearchResultsSearchTermQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.SectionSearchResults>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Search/SectionSearchResults/{searchTerm}', toValue(params), keyArgs] as const
}

export function getApiSearchSectionSearchResultsSearchTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.SectionSearchResults>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSearchSectionSearchResultsSearchTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Search.SectionSearchResults(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Search.SectionSearchResults>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Search.SectionSearchResults>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSearchSectionSearchResultsSearchTermQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiSearchSectionSearchResultsSearchTermQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Search.SectionSearchResults(toValue(params)).get({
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

export function getApiSectionSectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Section>[0]>,
) {
  return ['api', '/api/Section/{sectionId}', toValue(params)] as const
}

export function getApiSectionSectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Section>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Section>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSectionSectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Section(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Section>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Section>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSectionSectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiSectionSectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Section(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
