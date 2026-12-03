import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getGetOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionKey(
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

export function useGetOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.updatenotification
          .api(params)
          .applist(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['applist']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.updatenotification
          .api(params)
          .applist(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdKey(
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

export function useGetOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.updatenotification
          .api(params)
          .changelog(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['updatenotification']['api']>['changelog']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.updatenotification
          .api(params)
          .changelog(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
