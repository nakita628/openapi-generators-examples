import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getMapKey() {
  return ['map'] as const
}

export function getGetMapVersionNumberStaticimageKey(
  params: Parameters<typeof client.map>[0],
  options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/staticimage', params, keyArgs] as const
}

export function useGetMapVersionNumberStaticimage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.map>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberStaticimageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.map(params).staticimage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapVersionNumberStaticimage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.map>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.map>['staticimage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberStaticimageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['staticimage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.map(params).staticimage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapVersionNumberWmsIndexKey(
  params: Parameters<typeof client.map>[0],
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/wms/', params, keyArgs] as const
}

export function useGetMapVersionNumberWmsIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.map>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberWmsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.map(params).wms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapVersionNumberWmsIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.map>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberWmsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.map(params).wms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapVersionNumberWmsIndexKey(
  params: Parameters<typeof client.map>[0],
  options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/{versionNumber}/wms//', params, keyArgs] as const
}

export function useGetMapVersionNumberWmsIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.map>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberWmsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.map(params).wms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapVersionNumberWmsIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.map>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.map>['wms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberWmsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.map>['wms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.map(params).wms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlKey(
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

export function useGetMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .map(params)
          .wmts(params2)(params3)
          ['WMTSCapabilities.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.map>['wmts']>>['WMTSCapabilities.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .map(params)
          .wmts(params2)(params3)
          ['WMTSCapabilities.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
