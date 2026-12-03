import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getVKey() {
  return ['_v'] as const
}

export function getVCmsApiBuilderIdIndexQueryKey(params: Parameters<typeof client._v.cms.api>[0]) {
  return ['_v', '/_v/cms/api/{builderId}/', params] as const
}

export function getVCmsApiBuilderIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  options?: Parameters<ReturnType<typeof client._v.cms.api>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVCmsApiBuilderIdIndexQueryKey>
  >({
    queryKey: getVCmsApiBuilderIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client._v.cms
        .api(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVCmsApiBuilderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVCmsApiBuilderIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client._v.cms.api>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVCmsApiBuilderIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVCmsApiBuilderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVCmsApiBuilderIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client._v.cms.api>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVCmsApiBuilderIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVCmsApiBuilderIdContentTypeQueryKey(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['_v', '/_v/cms/api/{builderId}/{content-type}', params, params2, keyArgs] as const
}

export function getVCmsApiBuilderIdContentTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVCmsApiBuilderIdContentTypeQueryKey>
  >({
    queryKey: getVCmsApiBuilderIdContentTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client._v.cms
        .api(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVCmsApiBuilderIdContentType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVCmsApiBuilderIdContentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVCmsApiBuilderIdContentTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVCmsApiBuilderIdContentType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVCmsApiBuilderIdContentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVCmsApiBuilderIdContentTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '_v',
    '/_v/cms/api/{builderId}/{content-type}/{document-id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey>
  >({
    queryKey: getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client._v.cms
        .api(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVCmsApiBuilderIdContentTypeDocumentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryOptions<TData, TError>(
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

export function useSuspenseVCmsApiBuilderIdContentTypeDocumentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryOptions<TData, TError>(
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
