import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getMapKey() {
  return ['map'] as const
}

export function getMapVersionNumberStaticimageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/staticimage', toValue(params), keyArgs] as const
}

export function getMapVersionNumberStaticimageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0],
) {
  return {
    queryKey: computed(() => getMapVersionNumberStaticimageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .map(toValue(params))
        .staticimage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMapVersionNumberStaticimage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMapVersionNumberStaticimageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMapVersionNumberStaticimageQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .map(toValue(params))
          .staticimage.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMapVersionNumberWmsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/wms/', toValue(params), keyArgs] as const
}

export function getMapVersionNumberWmsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  return {
    queryKey: computed(() => getMapVersionNumberWmsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .map(toValue(params))
        .wms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMapVersionNumberWmsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMapVersionNumberWmsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMapVersionNumberWmsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .map(toValue(params))
          .wms.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMapVersionNumberWmsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/wms//', toValue(params), keyArgs] as const
}

export function getMapVersionNumberWmsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  return {
    queryKey: computed(() => getMapVersionNumberWmsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .map(toValue(params))
        .wms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMapVersionNumberWmsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMapVersionNumberWmsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMapVersionNumberWmsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .map(toValue(params))
          .wms.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.map>['wmts']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.map>['wmts']>>[0]>,
) {
  return [
    'map',
    '/map/{versionNumber}/wmts/{key}/{wmtsVersion}/WMTSCapabilities.xml',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.map>['wmts']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.map>['wmts']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .map(toValue(params))
        .wmts(toValue(params2))(toValue(params3))
        ['WMTSCapabilities.xml'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.map>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.map>['wmts']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.map>['wmts']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.map>['wmts']>
                >['WMTSCapabilities.xml']['get']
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
                  ReturnType<ReturnType<typeof client.map>['wmts']>
                >['WMTSCapabilities.xml']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .map(toValue(params))
          .wmts(toValue(params2))(toValue(params3))
          ['WMTSCapabilities.xml'].get({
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
