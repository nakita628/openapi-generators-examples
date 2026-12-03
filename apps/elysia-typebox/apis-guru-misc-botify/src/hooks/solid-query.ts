import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnalysesKey() {
  return ['analyses'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getAnalysesUsernameProjectSlugQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.analyses>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyses', '/analyses/{username}/{project_slug}', params, params2, keyArgs] as const
}

export function getAnalysesUsernameProjectSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.analyses>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.analyses>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics',
    params,
    params2,
    params3,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .crawl_statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugCrawlStatistics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['crawl_statistics']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/time',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['crawl_statistics']['time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['crawl_statistics']['time']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['crawl_statistics']['time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .crawl_statistics.time.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['crawl_statistics']['time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['crawl_statistics']['time']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['crawl_statistics']['time']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['time']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
  >[0],
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/urls/{list_type}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .crawl_statistics.urls(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.analyses>>
                  >['crawl_statistics']['urls']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['ganalytics']['orphan_urls']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['ganalytics']['orphan_urls']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['ganalytics']['orphan_urls']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/ganalytics/orphan_urls/{medium}/{source}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.analyses>>
            >['features']['ganalytics']['orphan_urls']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.analyses>>
            >['features']['ganalytics']['orphan_urls']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['ganalytics']['orphan_urls']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['ganalytics']['orphan_urls']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['ganalytics']['orphan_urls']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.analyses>>
              >['features']['ganalytics']['orphan_urls']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey
    >
  >({
    queryKey:
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.ganalytics.orphan_urls(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSource<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.analyses>>
            >['features']['ganalytics']['orphan_urls']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.analyses>>
            >['features']['ganalytics']['orphan_urls']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['ganalytics']['orphan_urls']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['ganalytics']['orphan_urls']
    >
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<typeof client.analyses>>
                    >['features']['ganalytics']['orphan_urls']
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['ganalytics']['orphan_urls']
        >
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/links/percentiles',
    params,
    params2,
    params3,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['links']['percentiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['links']['percentiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['links']['percentiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['links']['percentiles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.links.percentiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['links']['percentiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['links']['percentiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['features']['links']['percentiles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['links']['percentiles']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/pagerank/lost',
    params,
    params2,
    params3,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['pagerank']['lost']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['pagerank']['lost']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['pagerank']['lost']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['pagerank']['lost']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.pagerank.lost.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLost<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['pagerank']['lost']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['pagerank']['lost']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['features']['pagerank']['lost']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['pagerank']['lost']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/report',
    params,
    params2,
    params3,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['report']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['sitemaps']['report']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.sitemaps.report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['features']['sitemaps']['report']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['sitemaps']['report']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['samples']['out_of_config']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/samples/out_of_config',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['out_of_config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['out_of_config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['samples']['out_of_config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['sitemaps']['samples']['out_of_config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey
    >
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.sitemaps.samples.out_of_config.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['out_of_config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['out_of_config']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['features']['sitemaps']['samples']['out_of_config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['sitemaps']['samples']['out_of_config']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['samples']['sitemap_only']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/samples/sitemap_only',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['sitemap_only']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['sitemap_only']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['samples']['sitemap_only']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['sitemaps']['samples']['sitemap_only']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey
    >
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.sitemaps.samples.sitemap_only.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnly<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['sitemap_only']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['sitemaps']['samples']['sitemap_only']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['features']['sitemaps']['samples']['sitemap_only']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['sitemaps']['samples']['sitemap_only']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['top_domains']['domains']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/top_domains/domains',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['domains']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['domains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['top_domains']['domains']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['top_domains']['domains']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.top_domains.domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['domains']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['domains']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['features']['top_domains']['domains']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['top_domains']['domains']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['top_domains']['subdomains']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/top_domains/subdomains',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['subdomains']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['subdomains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['top_domains']['subdomains']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['features']['top_domains']['subdomains']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey
    >
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .features.top_domains.subdomains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['subdomains']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['top_domains']['subdomains']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['features']['top_domains']['subdomains']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['top_domains']['subdomains']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsMutationKey() {
  return ['analyses', '/analyses/{username}/{project_slug}/{analysis_slug}/urls', 'POST'] as const
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnalysesUsernameProjectSlugAnalysisSlugUrls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']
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
    const mutationDefaults = getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsMutationKey() {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/aggs',
    'POST',
  ] as const
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls.aggs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnalysesUsernameProjectSlugAnalysisSlugUrlsAggs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']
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
    const mutationDefaults = getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/datamodel',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls.datamodel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['urls']['datamodel']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls.export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugUrlsExport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsExportMutationKey() {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export',
    'POST',
  ] as const
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnalysesUsernameProjectSlugAnalysisSlugUrlsExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['post']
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
    const mutationDefaults =
      getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsExportMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
  >[0],
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export/{url_export_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls.export(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersMutationKey() {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/suggested_filters',
    'POST',
  ] as const
}

export function getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['urls']['suggested_filters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.analyses>>
          >['urls']['suggested_filters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['urls']['suggested_filters']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['urls']['suggested_filters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls.suggested_filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFilters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['urls']['suggested_filters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.analyses>>
                >['urls']['suggested_filters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.analyses>>
              >['urls']['suggested_filters']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.analyses>>
              >['urls']['suggested_filters']['post']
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
    const mutationDefaults =
      getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/{url}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey>
  >({
    queryKey: getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)(params2)(params3)
        .urls(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnalysesUsernameProjectSlugAnalysisSlugUrlsUrl<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProjectsUsernameQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{username}', params, keyArgs] as const
}

export function getProjectsUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsUsernameQueryKey>
  >({
    queryKey: getProjectsUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorMutationKey() {
  return [
    'projects',
    '/projects/{username}/{project_slug}/features/url_rewriting/rules_validator',
    'POST',
  ] as const
}

export function getPostProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['features']['url_rewriting']['rules_validator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>
          >['features']['url_rewriting']['rules_validator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['features']['url_rewriting']['rules_validator']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['features']['url_rewriting']['rules_validator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .features.url_rewriting.rules_validator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['features']['url_rewriting']['rules_validator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['features']['url_rewriting']['rules_validator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['features']['url_rewriting']['rules_validator']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['features']['url_rewriting']['rules_validator']['post']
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
    const mutationDefaults =
      getPostProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorMutationOptions<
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

export function getProjectsUsernameProjectSlugFiltersQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{username}/{project_slug}/filters',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsUsernameProjectSlugFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsUsernameProjectSlugFiltersQueryKey>
  >({
    queryKey: getProjectsUsernameProjectSlugFiltersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsUsernameProjectSlugFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsUsernameProjectSlugFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsUsernameProjectSlugFiltersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProjectsUsernameProjectSlugFiltersIdentifierQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0],
) {
  return [
    'projects',
    '/projects/{username}/{project_slug}/filters/{identifier}',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsUsernameProjectSlugFiltersIdentifierQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsUsernameProjectSlugFiltersIdentifierQueryKey>
  >({
    queryKey: getProjectsUsernameProjectSlugFiltersIdentifierQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .filters(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsUsernameProjectSlugFiltersIdentifier<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsUsernameProjectSlugFiltersIdentifierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsUsernameProjectSlugFiltersIdentifierQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsUsernameProjectSlugUrlsAggsMutationKey() {
  return ['projects', '/projects/{username}/{project_slug}/urls/aggs', 'POST'] as const
}

export function getPostProjectsUsernameProjectSlugUrlsAggsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsUsernameProjectSlugUrlsAggsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).urls.aggs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsUsernameProjectSlugUrlsAggs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']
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
    const mutationDefaults = getPostProjectsUsernameProjectSlugUrlsAggsMutationOptions<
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
