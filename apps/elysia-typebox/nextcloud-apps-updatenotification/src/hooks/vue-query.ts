import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
    >[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/updatenotification/api/{apiVersion}/applist/{newVersion}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.updatenotification
        .api(toValue(params))
        .applist(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.updatenotification
          .api(toValue(params))
          .applist(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.updatenotification
        .api(toValue(params))
        .changelog(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.updatenotification
          .api(toValue(params))
          .changelog(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
