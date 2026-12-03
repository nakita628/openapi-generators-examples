import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getMapKey() {
  return ['map'] as const
}

export function getMapVersionNumberStaticimageQueryKey(
  params: Parameters<typeof client.map>[0],
  options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/staticimage', params, keyArgs] as const
}

export function getMapVersionNumberStaticimageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.map>[0],
  options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapVersionNumberStaticimageQueryKey>
  >({
    queryKey: getMapVersionNumberStaticimageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .map(params)
        .staticimage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMapVersionNumberStaticimage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.map>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMapVersionNumberStaticimageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMapVersionNumberStaticimageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMapVersionNumberWmsIndexQueryKey(
  params: Parameters<typeof client.map>[0],
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/wms/', params, keyArgs] as const
}

export function getMapVersionNumberWmsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.map>[0],
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapVersionNumberWmsIndexQueryKey>
  >({
    queryKey: getMapVersionNumberWmsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .map(params)
        .wms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMapVersionNumberWmsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.map>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMapVersionNumberWmsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMapVersionNumberWmsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMapVersionNumberWmsIndexQueryKey(
  params: Parameters<typeof client.map>[0],
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/wms//', params, keyArgs] as const
}

export function getMapVersionNumberWmsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.map>[0],
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapVersionNumberWmsIndexQueryKey>
  >({
    queryKey: getMapVersionNumberWmsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .map(params)
        .wms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMapVersionNumberWmsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.map>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMapVersionNumberWmsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMapVersionNumberWmsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey(
  params: Parameters<typeof client.map>[0],
  params2: Parameters<ReturnType<typeof client.map>['wmts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.map>['wmts']>>[0],
) {
  return [
    'map',
    '/map/{versionNumber}/wmts/{key}/{wmtsVersion}/WMTSCapabilities.xml',
    params,
    params2,
    params3,
  ] as const
}

export function getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryOptions<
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
  params: Parameters<typeof client.map>[0],
  params2: Parameters<ReturnType<typeof client.map>['wmts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.map>['wmts']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey>
  >({
    queryKey: getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .map(params)
        .wmts(params2)(params3)
        ['WMTSCapabilities.xml'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml<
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
  params: () => Parameters<typeof client.map>[0],
  params2: () => Parameters<ReturnType<typeof client.map>['wmts']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.map>['wmts']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
