import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']>[0],
) {
  return ['ocs', '/ocs/v2.php/apps/profile/api/v1/resources/{userId}', params] as const
}

export function getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.profile.api.v1
        .resources(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsProfileApiV1ResourcesUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsProfileApiV1ResourcesUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['profile']['api']['v1']['resources']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsProfileApiV1ResourcesUserIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
