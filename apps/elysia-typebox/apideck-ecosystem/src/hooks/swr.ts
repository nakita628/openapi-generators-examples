import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getEcosystemsKey() {
  return ['ecosystems'] as const
}

export function getGetEcosystemsEcosystemIdKey(params: Parameters<typeof client.ecosystems>[0]) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}', params] as const
}

export function useGetEcosystemsEcosystemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdCategoriesKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/categories', params, keyArgs] as const
}

export function useGetEcosystemsEcosystemIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCategoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCategoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdCategoriesIdKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/categories/{id}', params, params2] as const
}

export function useGetEcosystemsEcosystemIdCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCategoriesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .categories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCategoriesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .categories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdCategoriesIdListingsKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/categories/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetEcosystemsEcosystemIdCategoriesIdListings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCategoriesIdListingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .categories(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdCategoriesIdListings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCategoriesIdListingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .categories(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdCollectionsKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/collections', params, keyArgs] as const
}

export function useGetEcosystemsEcosystemIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdCollectionsIdKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/collections/{id}', params, params2] as const
}

export function useGetEcosystemsEcosystemIdCollectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCollectionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .collections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdCollectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCollectionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .collections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdCollectionsIdListingsKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/collections/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetEcosystemsEcosystemIdCollectionsIdListings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCollectionsIdListingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .collections(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdCollectionsIdListings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdCollectionsIdListingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .collections(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdListingsKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/listings', params, keyArgs] as const
}

export function useGetEcosystemsEcosystemIdListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdListingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdListingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdListingsIdKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/listings/{id}', params, params2] as const
}

export function useGetEcosystemsEcosystemIdListingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdListingsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).listings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdListingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdListingsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).listings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdProductsKey(
  params: Parameters<typeof client.ecosystems>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/products', params] as const
}

export function useGetEcosystemsEcosystemIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdProductsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdProductsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdProductsIdKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/products/{id}', params, params2] as const
}

export function useGetEcosystemsEcosystemIdProductsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdProductsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).products(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdProductsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdProductsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecosystems(params).products(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcosystemsEcosystemIdProductsIdListingsKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/products/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetEcosystemsEcosystemIdProductsIdListings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdProductsIdListingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .products(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcosystemsEcosystemIdProductsIdListings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcosystemsEcosystemIdProductsIdListingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ecosystems(params)
          .products(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
