import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getSitesKey() {
  return ['sites'] as const
}

export function getSitesQueryKey() {
  return ['sites', '/sites'] as const
}

export function getSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesQueryKey>
  >({
    queryKey: getSitesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSitesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSitesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSitesSiteUrlQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{siteUrl}', params] as const
}

export function getSitesSiteUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteUrlQueryKey>
  >({
    queryKey: getSitesSiteUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSitesSiteUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSitesSiteUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSitesSiteUrlQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSitesSiteUrlMutationKey() {
  return ['sites', '/sites/{siteUrl}', 'PUT'] as const
}

export function getPutSitesSiteUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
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
      const { data, error } = await client.sites(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSitesSiteUrl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSitesSiteUrlMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSitesSiteUrlMutationKey() {
  return ['sites', '/sites/{siteUrl}', 'DELETE'] as const
}

export function getDeleteSitesSiteUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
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
      const { data, error } = await client.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSitesSiteUrl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSitesSiteUrlMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sites>[0]) {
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
      const { data, error } = await client.sites(params).searchAnalytics.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSitesSiteUrlSearchAnalyticsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['searchAnalytics']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSitesSiteUrlSearchAnalyticsQueryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSitesSiteUrlSitemapsQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['sitemaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteUrl}/sitemaps', params, keyArgs] as const
}

export function getSitesSiteUrlSitemapsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['sitemaps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteUrlSitemapsQueryKey>
  >({
    queryKey: getSitesSiteUrlSitemapsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .sitemaps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSitesSiteUrlSitemaps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['sitemaps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSitesSiteUrlSitemapsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['sitemaps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSitesSiteUrlSitemapsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSitesSiteUrlSitemapsFeedpathQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['sitemaps']>[0],
) {
  return ['sites', '/sites/{siteUrl}/sitemaps/{feedpath}', params, params2] as const
}

export function getSitesSiteUrlSitemapsFeedpathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['sitemaps']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteUrlSitemapsFeedpathQueryKey>
  >({
    queryKey: getSitesSiteUrlSitemapsFeedpathQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .sitemaps(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSitesSiteUrlSitemapsFeedpath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['sitemaps']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSitesSiteUrlSitemapsFeedpathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSitesSiteUrlSitemapsFeedpathQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['sitemaps']>[0],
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
      const { data, error } = await client.sites(params).sitemaps(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['sitemaps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSitesSiteUrlSitemapsFeedpathMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['sitemaps']>[0],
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
      const { data, error } = await client.sites(params).sitemaps(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSitesSiteUrlSitemapsFeedpath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['sitemaps']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['sitemaps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSitesSiteUrlSitemapsFeedpathMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
