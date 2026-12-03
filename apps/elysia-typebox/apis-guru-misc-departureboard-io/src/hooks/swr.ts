import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getGetArrivalsAndDeparturesByCRSKey() {
  return ['getArrivalsAndDeparturesByCRS'] as const
}

export function getGetArrivalsByCRSKey() {
  return ['getArrivalsByCRS'] as const
}

export function getGetDeparturesByCRSKey() {
  return ['getDeparturesByCRS'] as const
}

export function getGetFastestDeparturesByCRSKey() {
  return ['getFastestDeparturesByCRS'] as const
}

export function getGetNextDeparturesByCRSKey() {
  return ['getNextDeparturesByCRS'] as const
}

export function getGetServiceDetailsByIDKey() {
  return ['getServiceDetailsByID'] as const
}

export function getGetGetArrivalsAndDeparturesByCRSCRSKey(
  params: Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getArrivalsAndDeparturesByCRS',
    '/getArrivalsAndDeparturesByCRS/{CRS}',
    params,
    keyArgs,
  ] as const
}

export function useGetGetArrivalsAndDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetArrivalsAndDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .getArrivalsAndDeparturesByCRS(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetArrivalsAndDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetArrivalsAndDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .getArrivalsAndDeparturesByCRS(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetArrivalsByCRSCRSKey(
  params: Parameters<typeof client.getArrivalsByCRS>[0],
  options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getArrivalsByCRS', '/getArrivalsByCRS/{CRS}', params, keyArgs] as const
}

export function useGetGetArrivalsByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetArrivalsByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getArrivalsByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetArrivalsByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetArrivalsByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getArrivalsByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetDeparturesByCRSCRSKey(
  params: Parameters<typeof client.getDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDeparturesByCRS', '/getDeparturesByCRS/{CRS}', params, keyArgs] as const
}

export function useGetGetDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getDeparturesByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getDeparturesByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetFastestDeparturesByCRSCRSKey(
  params: Parameters<typeof client.getFastestDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getFastestDeparturesByCRS', '/getFastestDeparturesByCRS/{CRS}', params, keyArgs] as const
}

export function useGetGetFastestDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getFastestDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetFastestDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getFastestDeparturesByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetFastestDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getFastestDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetFastestDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getFastestDeparturesByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetNextDeparturesByCRSCRSKey(
  params: Parameters<typeof client.getNextDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getNextDeparturesByCRS', '/getNextDeparturesByCRS/{CRS}', params, keyArgs] as const
}

export function useGetGetNextDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getNextDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetNextDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getNextDeparturesByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetNextDeparturesByCRSCRS<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getNextDeparturesByCRS>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetNextDeparturesByCRSCRSKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getNextDeparturesByCRS(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetServiceDetailsByIDServiceIDKey(
  params: Parameters<typeof client.getServiceDetailsByID>[0],
  options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getServiceDetailsByID', '/getServiceDetailsByID/{serviceID}', params, keyArgs] as const
}

export function useGetGetServiceDetailsByIDServiceID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getServiceDetailsByID>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetServiceDetailsByIDServiceIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getServiceDetailsByID(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetServiceDetailsByIDServiceID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getServiceDetailsByID>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetServiceDetailsByIDServiceIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getServiceDetailsByID(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
