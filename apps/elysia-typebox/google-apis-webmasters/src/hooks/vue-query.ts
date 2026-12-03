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

export function getSitesKey() {
  return ['sites'] as const
}

export function getSitesQueryKey() {
  return ['sites', '/sites'] as const
}

export function getSitesQueryOptions(options?: Parameters<typeof client.sites.get>[0]) {
  return {
    queryKey: getSitesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          ReturnType<typeof getSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSitesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sites.get({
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

export function getSitesSiteUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{siteUrl}', toValue(params)] as const
}

export function getSitesSiteUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSitesSiteUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSitesSiteUrlMutationKey() {
  return ['sites', '/sites/{siteUrl}', 'PUT'] as const
}

export function getPutSitesSiteUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteUrl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sites>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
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
  const mutationDefaults = getPutSitesSiteUrlMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSitesSiteUrlMutationKey() {
  return ['sites', '/sites/{siteUrl}', 'DELETE'] as const
}

export function getDeleteSitesSiteUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteUrl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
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
  const mutationDefaults = getDeleteSitesSiteUrlMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSitesSiteUrlSearchAnalyticsQueryMutationKey() {
  return ['sites', '/sites/{siteUrl}/searchAnalytics/query', 'POST'] as const
}

export function getPostSitesSiteUrlSearchAnalyticsQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteUrlSearchAnalyticsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(toValue(params))
        .searchAnalytics.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteUrlSearchAnalyticsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sites>['searchAnalytics']['query']['post']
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
  const mutationDefaults = getPostSitesSiteUrlSearchAnalyticsQueryMutationOptions<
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

export function getSitesSiteUrlSitemapsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['sitemaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteUrl}/sitemaps', toValue(params), keyArgs] as const
}

export function getSitesSiteUrlSitemapsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['sitemaps']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteUrlSitemapsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .sitemaps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSitesSiteUrlSitemaps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteUrlSitemapsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['sitemaps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteUrlSitemapsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .sitemaps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteUrlSitemapsFeedpathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['sitemaps']>[0]>,
) {
  return [
    'sites',
    '/sites/{siteUrl}/sitemaps/{feedpath}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteUrlSitemapsFeedpathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['sitemaps']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteUrlSitemapsFeedpathQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .sitemaps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSitesSiteUrlSitemapsFeedpath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['sitemaps']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteUrlSitemapsFeedpathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteUrlSitemapsFeedpathQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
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

export function getPutSitesSiteUrlSitemapsFeedpathMutationKey() {
  return ['sites', '/sites/{siteUrl}/sitemaps/{feedpath}', 'PUT'] as const
}

export function getPutSitesSiteUrlSitemapsFeedpathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['sitemaps']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteUrlSitemapsFeedpathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(toValue(params))
        .sitemaps(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['sitemaps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>[1]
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
  const mutationDefaults = getPutSitesSiteUrlSitemapsFeedpathMutationOptions<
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

export function getDeleteSitesSiteUrlSitemapsFeedpathMutationKey() {
  return ['sites', '/sites/{siteUrl}/sitemaps/{feedpath}', 'DELETE'] as const
}

export function getDeleteSitesSiteUrlSitemapsFeedpathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['sitemaps']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteUrlSitemapsFeedpathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(toValue(params))
        .sitemaps(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['sitemaps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']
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
  const mutationDefaults = getDeleteSitesSiteUrlSitemapsFeedpathMutationOptions<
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
