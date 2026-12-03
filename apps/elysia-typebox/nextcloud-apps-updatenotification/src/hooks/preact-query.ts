import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/updatenotification/api/{apiVersion}/applist/{newVersion}',
    params,
    params2,
  ] as const
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
            >['applist']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey>
  >({
    queryKey: getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.updatenotification
        .api(params)
        .applist(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
                >['applist']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
                >['applist']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/updatenotification/api/{apiVersion}/changelog/{appId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
          >['changelog']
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
            (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
          >['changelog']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
            >['changelog']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.updatenotification
        .api(params)
        .changelog(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
          >['changelog']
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
            (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
          >['changelog']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
                >['changelog']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
          >['changelog']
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
            (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
          >['changelog']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['updatenotification']['api']
                >['changelog']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
