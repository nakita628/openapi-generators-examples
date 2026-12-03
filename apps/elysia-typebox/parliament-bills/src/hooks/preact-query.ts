import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1BillTypesQueryKey(
  options?: Parameters<typeof client.api.v1.BillTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/BillTypes', keyArgs] as const
}

export function getApiV1BillTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.BillTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillTypesQueryKey>
  >({
    queryKey: getApiV1BillTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.BillTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillTypes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.BillTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BillTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BillTypes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.BillTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BillTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BillsQueryKey(options?: Parameters<typeof client.api.v1.Bills.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Bills', keyArgs] as const
}

export function getApiV1BillsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Bills.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.Bills.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsQueryKey>
  >({
    queryKey: getApiV1BillsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Bills.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Bills<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Bills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Bills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Bills<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Bills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Bills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BillsBillIdQueryKey(params: Parameters<typeof client.api.v1.Bills>[0]) {
  return ['api', '/api/v1/Bills/{billId}', params] as const
}

export function getApiV1BillsBillIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdQueryKey>
  >({
    queryKey: getApiV1BillsBillIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BillsBillIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BillsBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BillsBillIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BillsBillIdNewsArticlesQueryKey(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Bills/{billId}/NewsArticles', params, keyArgs] as const
}

export function getApiV1BillsBillIdNewsArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdNewsArticlesQueryKey>
  >({
    queryKey: getApiV1BillsBillIdNewsArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .NewsArticles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillIdNewsArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdNewsArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BillsBillIdNewsArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BillsBillIdNewsArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdNewsArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BillsBillIdNewsArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdPublicationsQueryKey(
  params: Parameters<typeof client.api.v1.Bills>[0],
) {
  return ['api', '/api/v1/Bills/{billId}/Publications', params] as const
}

export function getApiV1BillsBillIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdPublicationsQueryKey>
  >({
    queryKey: getApiV1BillsBillIdPublicationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .Publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdPublicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BillsBillIdPublicationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BillsBillIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdPublicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BillsBillIdPublicationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesQueryKey(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Bills/{billId}/Stages', params, keyArgs] as const
}

export function getApiV1BillsBillIdStagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdStagesQueryKey>
  >({
    queryKey: getApiV1BillsBillIdStagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .Stages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillIdStages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BillsBillIdStagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BillsBillIdStages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BillsBillIdStagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesBillStageIdQueryKey(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
) {
  return ['api', '/api/v1/Bills/{billId}/Stages/{billStageId}', params, params2] as const
}

export function getApiV1BillsBillIdStagesBillStageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdQueryKey>
  >({
    queryKey: getApiV1BillsBillIdStagesBillStageIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .Stages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillIdStagesBillStageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BillsBillIdStagesBillStageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BillsBillIdStagesBillStageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BillsBillIdStagesBillStageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey>
  >({
    queryKey: getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .Stages(params2)
        .Amendments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillIdStagesBillStageIdAmendments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BillsBillIdStagesBillStageIdAmendments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
  >[0],
) {
  return [
    'api',
    '/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments/{amendmentId}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey>
  >({
    queryKey: getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .Stages(params2)
        .Amendments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryOptions<TData, TError>(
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

export function useSuspenseApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryOptions<TData, TError>(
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

export function getApiV1BillsBillIdStagesStageIdPublicationsQueryKey(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
) {
  return ['api', '/api/v1/Bills/{billId}/Stages/{stageId}/Publications', params, params2] as const
}

export function getApiV1BillsBillIdStagesStageIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BillsBillIdStagesStageIdPublicationsQueryKey>
  >({
    queryKey: getApiV1BillsBillIdStagesStageIdPublicationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Bills(params)
        .Stages(params2)
        .Publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BillsBillIdStagesStageIdPublications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesStageIdPublicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BillsBillIdStagesStageIdPublicationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BillsBillIdStagesStageIdPublications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Bills>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BillsBillIdStagesStageIdPublicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BillsBillIdStagesStageIdPublicationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1PublicationTypesQueryKey(
  options?: Parameters<typeof client.api.v1.PublicationTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/PublicationTypes', keyArgs] as const
}

export function getApiV1PublicationTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.PublicationTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PublicationTypesQueryKey>
  >({
    queryKey: getApiV1PublicationTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.PublicationTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PublicationTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublicationTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.PublicationTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PublicationTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PublicationTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublicationTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.PublicationTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PublicationTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
) {
  return [
    'api',
    '/api/v1/Publications/{publicationId}/Documents/{documentId}',
    params,
    params2,
  ] as const
}

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey>
  >({
    queryKey: getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Publications(params)
        .Documents(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PublicationsPublicationIdDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PublicationsPublicationIdDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
) {
  return [
    'api',
    '/api/v1/Publications/{publicationId}/Documents/{documentId}/Download',
    params,
    params2,
  ] as const
}

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey>
  >({
    queryKey: getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Publications(params)
        .Documents(params2)
        .Download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PublicationsPublicationIdDocumentsDocumentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Publications>['Documents']
              >['Download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PublicationsPublicationIdDocumentsDocumentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Publications>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Publications>['Documents']
              >['Download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1RssAllbillsRssQueryKey() {
  return ['api', '/api/v1/Rss/allbills.rss'] as const
}

export function getApiV1RssAllbillsRssQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.Rss)['allbills.rss']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RssAllbillsRssQueryKey>
  >({
    queryKey: getApiV1RssAllbillsRssQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Rss['allbills.rss'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1RssAllbillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RssAllbillsRssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['allbills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1RssAllbillsRssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1RssAllbillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RssAllbillsRssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['allbills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1RssAllbillsRssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1RssPrivatebillsRssQueryKey() {
  return ['api', '/api/v1/Rss/privatebills.rss'] as const
}

export function getApiV1RssPrivatebillsRssQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.Rss)['privatebills.rss']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RssPrivatebillsRssQueryKey>
  >({
    queryKey: getApiV1RssPrivatebillsRssQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Rss['privatebills.rss'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1RssPrivatebillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RssPrivatebillsRssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['privatebills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1RssPrivatebillsRssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1RssPrivatebillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RssPrivatebillsRssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['privatebills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1RssPrivatebillsRssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1RssPublicbillsRssQueryKey() {
  return ['api', '/api/v1/Rss/publicbills.rss'] as const
}

export function getApiV1RssPublicbillsRssQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.Rss)['publicbills.rss']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RssPublicbillsRssQueryKey>
  >({
    queryKey: getApiV1RssPublicbillsRssQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Rss['publicbills.rss'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1RssPublicbillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RssPublicbillsRssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['publicbills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1RssPublicbillsRssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1RssPublicbillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RssPublicbillsRssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['publicbills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1RssPublicbillsRssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SittingsQueryKey(
  options?: Parameters<typeof client.api.v1.Sittings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Sittings', keyArgs] as const
}

export function getApiV1SittingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.Sittings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SittingsQueryKey>
  >({
    queryKey: getApiV1SittingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Sittings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Sittings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SittingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Sittings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SittingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Sittings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SittingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Sittings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SittingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1StagesQueryKey(options?: Parameters<typeof client.api.v1.Stages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Stages', keyArgs] as const
}

export function getApiV1StagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Stages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.Stages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StagesQueryKey>
  >({
    queryKey: getApiV1StagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Stages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Stages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Stages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Stages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1StagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Stages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Stages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Stages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1StagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
