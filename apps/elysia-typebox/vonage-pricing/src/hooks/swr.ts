import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getGetFullPricingKey() {
  return ['get-full-pricing'] as const
}

export function getGetPrefixPricingKey() {
  return ['get-prefix-pricing'] as const
}

export function getGetPricingKey() {
  return ['get-pricing'] as const
}

export function getGetGetFullPricingOutboundTypeKey(
  params: Parameters<(typeof client)['get-full-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get-full-pricing', '/get-full-pricing/outbound/{type}', params, keyArgs] as const
}

export function useGetGetFullPricingOutboundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['get-full-pricing']['outbound']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetFullPricingOutboundTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['get-full-pricing'].outbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetFullPricingOutboundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['get-full-pricing']['outbound']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetFullPricingOutboundTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['get-full-pricing'].outbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetPrefixPricingOutboundTypeKey(
  params: Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get-prefix-pricing', '/get-prefix-pricing/outbound/{type}', params, keyArgs] as const
}

export function useGetGetPrefixPricingOutboundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPrefixPricingOutboundTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['get-prefix-pricing']
          .outbound(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetPrefixPricingOutboundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPrefixPricingOutboundTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['get-prefix-pricing']
          .outbound(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetPricingOutboundTypeKey(
  params: Parameters<(typeof client)['get-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get-pricing', '/get-pricing/outbound/{type}', params, keyArgs] as const
}

export function useGetGetPricingOutboundType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['get-pricing']['outbound']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPricingOutboundTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['get-pricing'].outbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetPricingOutboundType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['get-pricing']['outbound']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPricingOutboundTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['get-pricing'].outbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
