import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getContentAspectIdQueryKey(params: Parameters<typeof client.content>[0]) {
  return ['content', '/content/{aspectId}', params] as const
}

export function getContentAspectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: Parameters<ReturnType<typeof client.content>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentAspectIdQueryKey>
  >({
    queryKey: getContentAspectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .content(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContentAspectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentAspectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContentAspectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContentAspectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentAspectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContentAspectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContentAspectIdCivixDocumentIdQueryKey(
  params: Parameters<typeof client.content>[0],
  params2: Parameters<ReturnType<typeof client.content>>[0],
) {
  return ['content', '/content/{aspectId}/{civixDocumentId}', params, params2] as const
}

export function getContentAspectIdCivixDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.content>[0],
  params2: Parameters<ReturnType<typeof client.content>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.content>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentAspectIdCivixDocumentIdQueryKey>
  >({
    queryKey: getContentAspectIdCivixDocumentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .content(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.content>[0],
  params2: Parameters<ReturnType<typeof client.content>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentAspectIdCivixDocumentIdQueryKey>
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
      ...getContentAspectIdCivixDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContentAspectIdCivixDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.content>[0],
  params2: Parameters<ReturnType<typeof client.content>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentAspectIdCivixDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.content>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentAspectIdCivixDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}',
    params,
    params2,
    params3,
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryOptions<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey>
  >({
    queryKey: getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.document
        .id(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey>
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
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentIdAspectIdCivixIndexIdCivixDocumentId<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/search/{searchString}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryOptions<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey>
  >({
    queryKey: getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.document
        .id(params)(params2)(params3)
        .search(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey
        >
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
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml',
    params,
    params2,
    params3,
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryOptions<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey>
  >({
    queryKey: getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.document
        .id(params)(params2)(params3)
        .xml.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey>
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
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryKey>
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
  return useSuspenseQuery(
    {
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
  >[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml/search/{searchString}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryOptions<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey>
  >({
    queryKey: getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.document
        .id(params)(params2)(params3)
        .xml.search(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey
        >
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
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString<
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
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSearchAspectIdFullsearchQueryKey(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{aspectId}/fullsearch', params, keyArgs] as const
}

export function getSearchAspectIdFullsearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchAspectIdFullsearchQueryKey>
  >({
    queryKey: getSearchAspectIdFullsearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .search(params)
        .fullsearch.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.search>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchAspectIdFullsearchQueryKey>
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
      ...getSearchAspectIdFullsearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSearchAspectIdFullsearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchAspectIdFullsearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSearchAspectIdFullsearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
