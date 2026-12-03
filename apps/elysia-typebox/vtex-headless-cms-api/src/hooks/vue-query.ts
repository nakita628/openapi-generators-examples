import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getVKey() {
  return ['_v'] as const
}

export function getVCmsApiBuilderIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
) {
  return ['_v', '/_v/cms/api/{builderId}/', toValue(params)] as const
}

export function getVCmsApiBuilderIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  options?: Parameters<ReturnType<typeof client._v.cms.api>['get']>[0],
) {
  return {
    queryKey: computed(() => getVCmsApiBuilderIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client._v.cms
        .api(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVCmsApiBuilderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVCmsApiBuilderIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVCmsApiBuilderIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client._v.cms
          .api(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVCmsApiBuilderIdContentTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client._v.cms.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '_v',
    '/_v/cms/api/{builderId}/{content-type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVCmsApiBuilderIdContentTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client._v.cms.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVCmsApiBuilderIdContentTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client._v.cms
        .api(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client._v.cms.api>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVCmsApiBuilderIdContentTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVCmsApiBuilderIdContentTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client._v.cms
          .api(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client._v.cms.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '_v',
    '/_v/cms/api/{builderId}/{content-type}/{document-id}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client._v.cms.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client._v.cms
        .api(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client._v.cms.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client._v.cms.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVCmsApiBuilderIdContentTypeDocumentIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client._v.cms
          .api(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
