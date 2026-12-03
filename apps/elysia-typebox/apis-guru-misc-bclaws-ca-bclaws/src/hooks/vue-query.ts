import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getContentKey() {
  return ['content'] as const
}

export function getDocumentKey() {
  return ['document'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getContentAspectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
) {
  return ['content', '/content/{aspectId}', toValue(params)] as const
}

export function getContentAspectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  options?: Parameters<ReturnType<typeof client.content>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentAspectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .content(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContentAspectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentAspectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContentAspectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .content(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContentAspectIdCivixDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.content>>[0]>,
) {
  return [
    'content',
    '/content/{aspectId}/{civixDocumentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContentAspectIdCivixDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.content>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.content>>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentAspectIdCivixDocumentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .content(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContentAspectIdCivixDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.content>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentAspectIdCivixDocumentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.content>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContentAspectIdCivixDocumentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .content(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.document
        .id(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentIdAspectIdCivixIndexIdCivixDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.document
          .id(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0]
  >,
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/search/{searchString}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.document
        .id(toValue(params))(toValue(params2))(toValue(params3))
        .search(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.document
          .id(toValue(params))(toValue(params2))(toValue(params3))
          .search(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.document
        .id(toValue(params))(toValue(params2))(toValue(params3))
        .xml.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.document
          .id(toValue(params))(toValue(params2))(toValue(params3))
          .xml.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']>[0]
  >,
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml/search/{searchString}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.document
        .id(toValue(params))(toValue(params2))(toValue(params3))
        .xml.search(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.document.id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.document.id>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.document
          .id(toValue(params))(toValue(params2))(toValue(params3))
          .xml.search(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchAspectIdFullsearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{aspectId}/fullsearch', toValue(params), keyArgs] as const
}

export function getSearchAspectIdFullsearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchAspectIdFullsearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .search(toValue(params))
        .fullsearch.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchAspectIdFullsearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchAspectIdFullsearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchAspectIdFullsearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .search(toValue(params))
          .fullsearch.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
