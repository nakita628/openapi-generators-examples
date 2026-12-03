import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getWebmastersKey() {
  return ['webmasters'] as const
}

export function getPostV1UrlInspectionIndexInspectMutationKey() {
  return ['v1', '/v1/urlInspection/index:inspect', 'POST'] as const
}

export function getPostV1UrlInspectionIndexInspectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.urlInspection)['index:inspect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.urlInspection)['index:inspect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[0]
      options?: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UrlInspectionIndexInspectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.urlInspection['index:inspect'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UrlInspectionIndexInspect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.urlInspection)['index:inspect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.urlInspection)['index:inspect']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[0]
            options?: Parameters<(typeof client.v1.urlInspection)['index:inspect']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UrlInspectionIndexInspectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UrlTestingToolsMobileFriendlyTestRunMutationKey() {
  return ['v1', '/v1/urlTestingTools/mobileFriendlyTest:run', 'POST'] as const
}

export function getPostV1UrlTestingToolsMobileFriendlyTestRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>[0]
      options?: Parameters<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UrlTestingToolsMobileFriendlyTestRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.urlTestingTools['mobileFriendlyTest:run'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UrlTestingToolsMobileFriendlyTestRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.urlTestingTools)['mobileFriendlyTest:run']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UrlTestingToolsMobileFriendlyTestRunMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebmastersV3SitesQueryKey() {
  return ['webmasters', '/webmasters/v3/sites'] as const
}

export function getWebmastersV3SitesQueryOptions(
  options?: Parameters<typeof client.webmasters.v3.sites.get>[0],
) {
  return {
    queryKey: getWebmastersV3SitesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webmasters.v3.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebmastersV3Sites<
  TData = Extract<
    Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.webmasters.v3.sites.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebmastersV3SitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webmasters.v3.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebmastersV3SitesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webmasters.v3.sites.get({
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

export function getWebmastersV3SitesSiteUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
) {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}', toValue(params)] as const
}

export function getWebmastersV3SitesSiteUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebmastersV3SitesSiteUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webmasters.v3
        .sites(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebmastersV3SitesSiteUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebmastersV3SitesSiteUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebmastersV3SitesSiteUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webmasters.v3
          .sites(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWebmastersV3SitesSiteUrlMutationKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}', 'PUT'] as const
}

export function getPutWebmastersV3SitesSiteUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebmastersV3SitesSiteUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webmasters.v3.sites(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebmastersV3SitesSiteUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebmastersV3SitesSiteUrlMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebmastersV3SitesSiteUrlMutationKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}', 'DELETE'] as const
}

export function getDeleteWebmastersV3SitesSiteUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebmastersV3SitesSiteUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webmasters.v3
        .sites(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebmastersV3SitesSiteUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebmastersV3SitesSiteUrlMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebmastersV3SitesSiteUrlSearchAnalyticsQueryMutationKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}/searchAnalytics/query', 'POST'] as const
}

export function getPostWebmastersV3SitesSiteUrlSearchAnalyticsQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebmastersV3SitesSiteUrlSearchAnalyticsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webmasters.v3
        .sites(toValue(params))
        .searchAnalytics.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebmastersV3SitesSiteUrlSearchAnalyticsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webmasters.v3.sites>['searchAnalytics']['query']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebmastersV3SitesSiteUrlSearchAnalyticsQueryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebmastersV3SitesSiteUrlSitemapsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webmasters',
    '/webmasters/v3/sites/{siteUrl}/sitemaps',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWebmastersV3SitesSiteUrlSitemapsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebmastersV3SitesSiteUrlSitemapsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webmasters.v3
        .sites(toValue(params))
        .sitemaps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebmastersV3SitesSiteUrlSitemaps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebmastersV3SitesSiteUrlSitemapsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebmastersV3SitesSiteUrlSitemapsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webmasters.v3
          .sites(toValue(params))
          .sitemaps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebmastersV3SitesSiteUrlSitemapsFeedpathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0]
  >,
) {
  return [
    'webmasters',
    '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWebmastersV3SitesSiteUrlSitemapsFeedpathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWebmastersV3SitesSiteUrlSitemapsFeedpathQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webmasters.v3
        .sites(toValue(params))
        .sitemaps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebmastersV3SitesSiteUrlSitemapsFeedpath<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebmastersV3SitesSiteUrlSitemapsFeedpathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWebmastersV3SitesSiteUrlSitemapsFeedpathQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webmasters.v3
          .sites(toValue(params))
          .sitemaps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWebmastersV3SitesSiteUrlSitemapsFeedpathMutationKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}', 'PUT'] as const
}

export function getPutWebmastersV3SitesSiteUrlSitemapsFeedpathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebmastersV3SitesSiteUrlSitemapsFeedpathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webmasters.v3
        .sites(toValue(params))
        .sitemaps(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebmastersV3SitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebmastersV3SitesSiteUrlSitemapsFeedpathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebmastersV3SitesSiteUrlSitemapsFeedpathMutationKey() {
  return ['webmasters', '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}', 'DELETE'] as const
}

export function getDeleteWebmastersV3SitesSiteUrlSitemapsFeedpathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebmastersV3SitesSiteUrlSitemapsFeedpathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webmasters.v3
        .sites(toValue(params))
        .sitemaps(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebmastersV3SitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webmasters.v3.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webmasters.v3.sites>['sitemaps']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebmastersV3SitesSiteUrlSitemapsFeedpathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
