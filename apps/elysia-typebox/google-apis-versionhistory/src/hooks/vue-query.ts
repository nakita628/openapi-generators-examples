import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ParentChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/channels', toValue(params), keyArgs] as const
}

export function getV1ParentChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentChannelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['channels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentChannelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentPlatformsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['platforms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/platforms', toValue(params), keyArgs] as const
}

export function getV1ParentPlatformsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['platforms']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentPlatformsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .platforms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentPlatforms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['platforms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['platforms']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['platforms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['platforms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentPlatformsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['platforms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentPlatformsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .platforms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentReleasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['releases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/releases', toValue(params), keyArgs] as const
}

export function getV1ParentReleasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['releases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentReleasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .releases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentReleases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['releases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['releases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['releases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['releases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentReleasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['releases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentReleasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .releases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/versions', toValue(params), keyArgs] as const
}

export function getV1ParentVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
