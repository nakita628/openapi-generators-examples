import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getBng2latlongKey() {
  return ['bng2latlong'] as const
}

export function getGetBng2latlongEastingNorthingKey(
  params: Parameters<typeof client.bng2latlong>[0],
  params2: Parameters<ReturnType<typeof client.bng2latlong>>[0],
) {
  return ['bng2latlong', '/bng2latlong/{easting}/{northing}', params, params2] as const
}

export function useGetBng2latlongEastingNorthing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bng2latlong>[0],
  params2: Parameters<ReturnType<typeof client.bng2latlong>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBng2latlongEastingNorthingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bng2latlong(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBng2latlongEastingNorthing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bng2latlong>[0],
  params2: Parameters<ReturnType<typeof client.bng2latlong>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBng2latlongEastingNorthingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bng2latlong(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
