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

export function getAnalysesKey() {
  return ['analyses'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getAnalysesUsernameProjectSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.analyses>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.analyses>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalysesUsernameProjectSlugQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalysesUsernameProjectSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.analyses>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .crawl_statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugCrawlStatistics<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .crawl_statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/time',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['time']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .crawl_statistics.time.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTime<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .crawl_statistics.time.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
    >[0]
  >,
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/urls/{list_type}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .crawl_statistics.urls(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListType<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['crawl_statistics']['urls']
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
        getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .crawl_statistics.urls(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['ganalytics']['orphan_urls']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['ganalytics']['orphan_urls']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['ganalytics']['orphan_urls']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['ganalytics']['orphan_urls']
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.ganalytics.orphan_urls(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSource<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['ganalytics']['orphan_urls']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.analyses>>
        >['features']['ganalytics']['orphan_urls']
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.ganalytics.orphan_urls(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/links/percentiles',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['links']['percentiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.links.percentiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentiles<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['links']['percentiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.links.percentiles.get({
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

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/pagerank/lost',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['pagerank']['lost']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.pagerank.lost.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLost<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['pagerank']['lost']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.pagerank.lost.get({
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

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/report',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['report']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.sitemaps.report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReport<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['sitemaps']['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.sitemaps.report.get({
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

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['samples']['out_of_config']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.sitemaps.samples.out_of_config.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfig<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['sitemaps']['samples']['out_of_config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.sitemaps.samples.out_of_config.get({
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

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['sitemaps']['samples']['sitemap_only']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.sitemaps.samples.sitemap_only.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnly<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['sitemaps']['samples']['sitemap_only']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.sitemaps.samples.sitemap_only.get({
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

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['top_domains']['domains']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.top_domains.domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomains<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['top_domains']['domains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.top_domains.domains.get({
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

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.analyses>>
    >['features']['top_domains']['subdomains']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .features.top_domains.subdomains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomains<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.analyses>>
      >['features']['top_domains']['subdomains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .features.top_domains.subdomains.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalysesUsernameProjectSlugAnalysisSlugUrls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls.aggs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalysesUsernameProjectSlugAnalysisSlugUrlsAggs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['aggs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/datamodel',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls.datamodel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodel<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['datamodel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .urls.datamodel.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls.export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugUrlsExport<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .urls.export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalysesUsernameProjectSlugAnalysisSlugUrlsExport<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsExportMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']>[0]
  >,
) {
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export/{url_export_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls.export(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']['export']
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
        getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .urls.export(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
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
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls.suggested_filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFilters<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyses',
    '/analyses/{username}/{project_slug}/{analysis_slug}/urls/{url}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))(toValue(params2))(toValue(params3))
        .urls(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesUsernameProjectSlugAnalysisSlugUrlsUrl<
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
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.analyses>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analyses>>>['urls']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))(toValue(params2))(toValue(params3))
          .urls(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{username}', toValue(params), keyArgs] as const
}

export function getProjectsUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsUsernameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsUsernameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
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
        .projects(toValue(params))(toValue(params2))
        .features.url_rewriting.rules_validator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator<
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorMutationOptions<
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

export function getProjectsUsernameProjectSlugFiltersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{username}/{project_slug}/filters',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsUsernameProjectSlugFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsUsernameProjectSlugFiltersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))(toValue(params2))
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsUsernameProjectSlugFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsUsernameProjectSlugFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsUsernameProjectSlugFiltersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))(toValue(params2))
          .filters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsUsernameProjectSlugFiltersIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{username}/{project_slug}/filters/{identifier}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectsUsernameProjectSlugFiltersIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsUsernameProjectSlugFiltersIdentifierQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))(toValue(params2))
        .filters(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsUsernameProjectSlugFiltersIdentifier<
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsUsernameProjectSlugFiltersIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsUsernameProjectSlugFiltersIdentifierQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))(toValue(params2))
          .filters(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))(toValue(params2))
        .urls.aggs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsUsernameProjectSlugUrlsAggs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['urls']['aggs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsUsernameProjectSlugUrlsAggsMutationOptions<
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
