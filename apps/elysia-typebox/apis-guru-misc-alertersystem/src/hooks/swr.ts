import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiAlertLogKey(
  options?: Parameters<(typeof client.api)['alert-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-log', keyArgs] as const
}

export function useGetApiAlertLog<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertLog<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAlertLogStatusCodeKey(
  options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-log-status-code', keyArgs] as const
}

export function useGetApiAlertLogStatusCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogStatusCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log-status-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertLogStatusCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogStatusCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log-status-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAlertLogStatusCodeIdKey(
  params: Parameters<(typeof client.api)['alert-log-status-code']>[0],
) {
  return ['api', '/api/alert-log-status-code/{id}', params] as const
}

export function useGetApiAlertLogStatusCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-log-status-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogStatusCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log-status-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertLogStatusCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-log-status-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogStatusCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log-status-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAlertLogIdKey(params: Parameters<(typeof client.api)['alert-log']>[0]) {
  return ['api', '/api/alert-log/{id}', params] as const
}

export function useGetApiAlertLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAlertServiceKey(
  options?: Parameters<(typeof client.api)['alert-service']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-service', keyArgs] as const
}

export function useGetApiAlertService<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-service']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-service'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertService<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-service']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-service'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAlertServiceKey() {
  return ['api', '/api/alert-service', 'POST'] as const
}

export function usePostApiAlertService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['alert-service']['post']>[0]
      options?: Parameters<(typeof client.api)['alert-service']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAlertServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['alert-service']['post']>[0]
        options?: Parameters<(typeof client.api)['alert-service']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['alert-service']['post']>[0]
            options?: Parameters<(typeof client.api)['alert-service']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['alert-service'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAlertServiceTransportCodeKey(
  options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-service-transport-code', keyArgs] as const
}

export function useGetApiAlertServiceTransportCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceTransportCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-service-transport-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertServiceTransportCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceTransportCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-service-transport-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAlertServiceTransportCodeIdKey(
  params: Parameters<(typeof client.api)['alert-service-transport-code']>[0],
) {
  return ['api', '/api/alert-service-transport-code/{id}', params] as const
}

export function useGetApiAlertServiceTransportCodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-service-transport-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceTransportCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['alert-service-transport-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertServiceTransportCodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-service-transport-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceTransportCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['alert-service-transport-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAlertServiceIdKey(
  params: Parameters<(typeof client.api)['alert-service']>[0],
) {
  return ['api', '/api/alert-service/{id}', params] as const
}

export function useGetApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-service']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-service'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-service']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAlertServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['alert-service'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAlertServiceIdKey() {
  return ['api', '/api/alert-service/{id}', 'PUT'] as const
}

export function usePutApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-service']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAlertServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['alert-service'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAlertServiceIdKey() {
  return ['api', '/api/alert-service/{id}', 'DELETE'] as const
}

export function useDeleteApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-service']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAlertServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['alert-service'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCreditsConsumptionKey(
  options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/credits-consumption', keyArgs] as const
}

export function useGetApiCreditsConsumption<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditsConsumptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['credits-consumption'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditsConsumption<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditsConsumptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['credits-consumption'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCreditsConsumptionIdKey(
  params: Parameters<(typeof client.api)['credits-consumption']>[0],
) {
  return ['api', '/api/credits-consumption/{id}', params] as const
}

export function useGetApiCreditsConsumptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['credits-consumption']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['credits-consumption']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditsConsumptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['credits-consumption'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditsConsumptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['credits-consumption']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['credits-consumption']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditsConsumptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['credits-consumption'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiHttpMethodCodeKey(
  options?: Parameters<(typeof client.api)['http-method-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/http-method-code', keyArgs] as const
}

export function useGetApiHttpMethodCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['http-method-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHttpMethodCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['http-method-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHttpMethodCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['http-method-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHttpMethodCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['http-method-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiHttpMethodCodeIdKey(
  params: Parameters<(typeof client.api)['http-method-code']>[0],
) {
  return ['api', '/api/http-method-code/{id}', params] as const
}

export function useGetApiHttpMethodCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['http-method-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['http-method-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHttpMethodCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['http-method-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHttpMethodCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['http-method-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['http-method-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHttpMethodCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['http-method-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMediaObjectKey(
  options?: Parameters<(typeof client.api)['media-object']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media-object', keyArgs] as const
}

export function useGetApiMediaObject<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['media-object']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['media-object'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMediaObject<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['media-object']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['media-object'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiMediaObjectKey() {
  return ['api', '/api/media-object', 'POST'] as const
}

export function usePostApiMediaObject<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['media-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['media-object']['post']>[0]
      options?: Parameters<(typeof client.api)['media-object']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMediaObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['media-object']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['media-object']['post']>[0]
        options?: Parameters<(typeof client.api)['media-object']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['media-object']['post']>[0]
            options?: Parameters<(typeof client.api)['media-object']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['media-object'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiMediaObjectIdKey(
  params: Parameters<(typeof client.api)['media-object']>[0],
) {
  return ['api', '/api/media-object/{id}', params] as const
}

export function useGetApiMediaObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['media-object']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['media-object']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['media-object'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMediaObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['media-object']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['media-object']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['media-object'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiMediaObjectIdKey() {
  return ['api', '/api/media-object/{id}', 'DELETE'] as const
}

export function useDeleteApiMediaObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['media-object']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiMediaObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['media-object'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiMonitorKey(options?: Parameters<typeof client.api.monitor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor', keyArgs] as const
}

export function useGetApiMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.monitor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.monitor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.monitor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.monitor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiMonitorKey() {
  return ['api', '/api/monitor', 'POST'] as const
}

export function usePostApiMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.monitor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.monitor.post>[0]
      options?: Parameters<typeof client.api.monitor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.monitor.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.monitor.post>[0]
        options?: Parameters<typeof client.api.monitor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.monitor.post>[0]
            options?: Parameters<typeof client.api.monitor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.monitor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiMonitorStatusCodeKey(
  options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-status-code', keyArgs] as const
}

export function useGetApiMonitorStatusCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitorStatusCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMonitorStatusCodeIdKey(
  params: Parameters<(typeof client.api)['monitor-status-code']>[0],
) {
  return ['api', '/api/monitor-status-code/{id}', params] as const
}

export function useGetApiMonitorStatusCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-status-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitorStatusCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-status-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMonitorStatusLogKey(
  options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-status-log', keyArgs] as const
}

export function useGetApiMonitorStatusLog<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitorStatusLog<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMonitorStatusLogIdKey(
  params: Parameters<(typeof client.api)['monitor-status-log']>[0],
) {
  return ['api', '/api/monitor-status-log/{id}', params] as const
}

export function useGetApiMonitorStatusLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-status-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitorStatusLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-status-log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorStatusLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-status-log'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMonitorTypeCodeKey(
  options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-type-code', keyArgs] as const
}

export function useGetApiMonitorTypeCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorTypeCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-type-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitorTypeCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorTypeCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-type-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMonitorTypeCodeIdKey(
  params: Parameters<(typeof client.api)['monitor-type-code']>[0],
) {
  return ['api', '/api/monitor-type-code/{id}', params] as const
}

export function useGetApiMonitorTypeCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-type-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['monitor-type-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorTypeCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-type-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitorTypeCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-type-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['monitor-type-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMonitorTypeCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['monitor-type-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMonitorIdKey(params: Parameters<typeof client.api.monitor>[0]) {
  return ['api', '/api/monitor/{id}', params] as const
}

export function useGetApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.monitor>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMonitorIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.monitor(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.monitor>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMonitorIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.monitor(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiMonitorIdKey() {
  return ['api', '/api/monitor/{id}', 'PUT'] as const
}

export function usePutApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monitor>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.monitor>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.monitor>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiMonitorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.monitor>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.monitor>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.monitor>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.monitor>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.monitor(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiMonitorIdKey() {
  return ['api', '/api/monitor/{id}', 'DELETE'] as const
}

export function useDeleteApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monitor>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiMonitorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.monitor(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPartitionKey(options?: Parameters<typeof client.api.partition.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/partition', keyArgs] as const
}

export function useGetApiPartition<
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.partition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPartitionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.partition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPartition<
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.partition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPartitionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.partition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPartitionKey() {
  return ['api', '/api/partition', 'POST'] as const
}

export function usePostApiPartition<
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.partition.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.partition.post>[0]
      options?: Parameters<typeof client.api.partition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.partition.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.partition.post>[0]
        options?: Parameters<typeof client.api.partition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.partition.post>[0]
            options?: Parameters<typeof client.api.partition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.partition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPartitionIdKey(params: Parameters<typeof client.api.partition>[0]) {
  return ['api', '/api/partition/{id}', params] as const
}

export function useGetApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.partition>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.partition>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPartitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.partition(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.partition>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.partition>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPartitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.partition(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPartitionIdKey() {
  return ['api', '/api/partition/{id}', 'PUT'] as const
}

export function usePutApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.partition>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.partition>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.partition>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPartitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.partition>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.partition>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.partition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.partition>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.partition(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPartitionIdKey() {
  return ['api', '/api/partition/{id}', 'DELETE'] as const
}

export function useDeleteApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.partition>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.partition>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.partition>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPartitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.partition>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.partition>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.partition>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.partition>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.partition(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPingKey(options?: Parameters<typeof client.api.ping.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ping', keyArgs] as const
}

export function useGetApiPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPingKey() {
  return ['api', '/api/ping', 'POST'] as const
}

export function usePostApiPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ping.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ping.post>[0]
      options?: Parameters<typeof client.api.ping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.ping.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ping.post>[0]
        options?: Parameters<typeof client.api.ping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ping.post>[0]
            options?: Parameters<typeof client.api.ping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPingMethodCodeKey(
  options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ping-method-code', keyArgs] as const
}

export function useGetApiPingMethodCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPingMethodCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ping-method-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPingMethodCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPingMethodCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ping-method-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPingMethodCodeIdKey(
  params: Parameters<(typeof client.api)['ping-method-code']>[0],
) {
  return ['api', '/api/ping-method-code/{id}', params] as const
}

export function useGetApiPingMethodCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ping-method-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['ping-method-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPingMethodCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ping-method-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPingMethodCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ping-method-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['ping-method-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPingMethodCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['ping-method-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPingIdKey(params: Parameters<typeof client.api.ping>[0]) {
  return ['api', '/api/ping/{id}', params] as const
}

export function useGetApiPingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.ping>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ping>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPingIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ping(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.ping>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ping>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPingIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ping(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTeamInvitationKey(
  options?: Parameters<(typeof client.api)['team-invitation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-invitation', keyArgs] as const
}

export function useGetApiTeamInvitation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['team-invitation']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamInvitationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-invitation'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTeamInvitation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['team-invitation']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamInvitationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-invitation'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTeamInvitationKey() {
  return ['api', '/api/team-invitation', 'POST'] as const
}

export function usePostApiTeamInvitation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['team-invitation']['post']>[0]
      options?: Parameters<(typeof client.api)['team-invitation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTeamInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['team-invitation']['post']>[0]
        options?: Parameters<(typeof client.api)['team-invitation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['team-invitation']['post']>[0]
            options?: Parameters<(typeof client.api)['team-invitation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['team-invitation'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTeamInvitationIdKey(
  params: Parameters<(typeof client.api)['team-invitation']>[0],
) {
  return ['api', '/api/team-invitation/{id}', params] as const
}

export function useGetApiTeamInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-invitation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamInvitationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-invitation'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTeamInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-invitation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamInvitationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-invitation'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiTeamInvitationIdKey() {
  return ['api', '/api/team-invitation/{id}', 'DELETE'] as const
}

export function useDeleteApiTeamInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-invitation']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTeamInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['team-invitation'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTeamMemberKey(
  options?: Parameters<(typeof client.api)['team-member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-member', keyArgs] as const
}

export function useGetApiTeamMember<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['team-member']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['team-member']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTeamMember<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['team-member']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['team-member']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTeamMemberRoleCodeKey(
  options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-member-role-code', keyArgs] as const
}

export function useGetApiTeamMemberRoleCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberRoleCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member-role-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTeamMemberRoleCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberRoleCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member-role-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTeamMemberRoleCodeIdKey(
  params: Parameters<(typeof client.api)['team-member-role-code']>[0],
) {
  return ['api', '/api/team-member-role-code/{id}', params] as const
}

export function useGetApiTeamMemberRoleCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member-role-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['team-member-role-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberRoleCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member-role-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTeamMemberRoleCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member-role-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['team-member-role-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberRoleCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member-role-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTeamMemberIdKey(
  params: Parameters<(typeof client.api)['team-member']>[0],
) {
  return ['api', '/api/team-member/{id}', params] as const
}

export function useGetApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['team-member']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['team-member']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTeamMemberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['team-member'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTeamMemberIdKey() {
  return ['api', '/api/team-member/{id}', 'PUT'] as const
}

export function usePutApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTeamMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['team-member'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTeamMemberIdKey() {
  return ['api', '/api/team-member/{id}', 'DELETE'] as const
}

export function useDeleteApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTeamMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['team-member'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTimezoneCodeKey(
  options?: Parameters<(typeof client.api)['timezone-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/timezone-code', keyArgs] as const
}

export function useGetApiTimezoneCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['timezone-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTimezoneCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['timezone-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTimezoneCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['timezone-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTimezoneCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['timezone-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTimezoneCodeIdKey(
  params: Parameters<(typeof client.api)['timezone-code']>[0],
) {
  return ['api', '/api/timezone-code/{id}', params] as const
}

export function useGetApiTimezoneCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['timezone-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['timezone-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTimezoneCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['timezone-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTimezoneCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['timezone-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['timezone-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTimezoneCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['timezone-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiTransportAlertaKey(
  options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-alerta', keyArgs] as const
}

export function useGetApiTransportAlerta<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAlertaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-alerta'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportAlerta<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAlertaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-alerta'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportAlertaKey() {
  return ['api', '/api/transport-alerta', 'POST'] as const
}

export function usePostApiTransportAlerta<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-alerta']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-alerta']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportAlertaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-alerta']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-alerta']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-alerta']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-alerta']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-alerta'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportAlertaIdKey(
  params: Parameters<(typeof client.api)['transport-alerta']>[0],
) {
  return ['api', '/api/transport-alerta/{id}', params] as const
}

export function useGetApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAlertaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-alerta'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAlertaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-alerta'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportAlertaIdKey() {
  return ['api', '/api/transport-alerta/{id}', 'PUT'] as const
}

export function usePutApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportAlertaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-alerta'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportAlertaIdKey() {
  return ['api', '/api/transport-alerta/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportAlertaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-alerta'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportAllMySmsKey(
  options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-all-my-sms', keyArgs] as const
}

export function useGetApiTransportAllMySms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAllMySmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-all-my-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportAllMySms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAllMySmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-all-my-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportAllMySmsKey() {
  return ['api', '/api/transport-all-my-sms', 'POST'] as const
}

export function usePostApiTransportAllMySms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportAllMySmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-all-my-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportAllMySmsIdKey(
  params: Parameters<(typeof client.api)['transport-all-my-sms']>[0],
) {
  return ['api', '/api/transport-all-my-sms/{id}', params] as const
}

export function useGetApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAllMySmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-all-my-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAllMySmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-all-my-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportAllMySmsIdKey() {
  return ['api', '/api/transport-all-my-sms/{id}', 'PUT'] as const
}

export function usePutApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportAllMySmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-all-my-sms'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportAllMySmsIdKey() {
  return ['api', '/api/transport-all-my-sms/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportAllMySmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-all-my-sms'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportAmazonSnsKey(
  options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-amazon-sns', keyArgs] as const
}

export function useGetApiTransportAmazonSns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAmazonSnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-amazon-sns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportAmazonSns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAmazonSnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-amazon-sns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportAmazonSnsKey() {
  return ['api', '/api/transport-amazon-sns', 'POST'] as const
}

export function usePostApiTransportAmazonSns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportAmazonSnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-amazon-sns'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportAmazonSnsIdKey(
  params: Parameters<(typeof client.api)['transport-amazon-sns']>[0],
) {
  return ['api', '/api/transport-amazon-sns/{id}', params] as const
}

export function useGetApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAmazonSnsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-amazon-sns'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportAmazonSnsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-amazon-sns'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportAmazonSnsIdKey() {
  return ['api', '/api/transport-amazon-sns/{id}', 'PUT'] as const
}

export function usePutApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportAmazonSnsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-amazon-sns'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportAmazonSnsIdKey() {
  return ['api', '/api/transport-amazon-sns/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportAmazonSnsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-amazon-sns'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportBandwidthKey(
  options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-bandwidth', keyArgs] as const
}

export function useGetApiTransportBandwidth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportBandwidthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-bandwidth'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportBandwidth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportBandwidthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-bandwidth'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportBandwidthKey() {
  return ['api', '/api/transport-bandwidth', 'POST'] as const
}

export function usePostApiTransportBandwidth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-bandwidth']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-bandwidth']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportBandwidthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-bandwidth']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-bandwidth']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-bandwidth']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-bandwidth']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-bandwidth'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportBandwidthIdKey(
  params: Parameters<(typeof client.api)['transport-bandwidth']>[0],
) {
  return ['api', '/api/transport-bandwidth/{id}', params] as const
}

export function useGetApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportBandwidthIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-bandwidth'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportBandwidthIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-bandwidth'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportBandwidthIdKey() {
  return ['api', '/api/transport-bandwidth/{id}', 'PUT'] as const
}

export function usePutApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportBandwidthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-bandwidth'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportBandwidthIdKey() {
  return ['api', '/api/transport-bandwidth/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportBandwidthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-bandwidth']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-bandwidth'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportChatworkKey(
  options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-chatwork', keyArgs] as const
}

export function useGetApiTransportChatwork<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportChatworkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-chatwork'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportChatwork<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportChatworkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-chatwork'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportChatworkKey() {
  return ['api', '/api/transport-chatwork', 'POST'] as const
}

export function usePostApiTransportChatwork<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-chatwork']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-chatwork']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportChatworkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-chatwork']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-chatwork']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-chatwork']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-chatwork']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-chatwork'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportChatworkIdKey(
  params: Parameters<(typeof client.api)['transport-chatwork']>[0],
) {
  return ['api', '/api/transport-chatwork/{id}', params] as const
}

export function useGetApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportChatworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-chatwork'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportChatworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-chatwork'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportChatworkIdKey() {
  return ['api', '/api/transport-chatwork/{id}', 'PUT'] as const
}

export function usePutApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportChatworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-chatwork'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportChatworkIdKey() {
  return ['api', '/api/transport-chatwork/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportChatworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-chatwork'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportClickSendKey(
  options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-click-send', keyArgs] as const
}

export function useGetApiTransportClickSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickSendKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-click-send'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportClickSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickSendKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-click-send'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportClickSendKey() {
  return ['api', '/api/transport-click-send', 'POST'] as const
}

export function usePostApiTransportClickSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-click-send']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-click-send']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportClickSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-click-send']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-click-send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-click-send']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-click-send']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-click-send'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportClickSendIdKey(
  params: Parameters<(typeof client.api)['transport-click-send']>[0],
) {
  return ['api', '/api/transport-click-send/{id}', params] as const
}

export function useGetApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickSendIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-click-send'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickSendIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-click-send'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportClickSendIdKey() {
  return ['api', '/api/transport-click-send/{id}', 'PUT'] as const
}

export function usePutApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportClickSendIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-click-send'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportClickSendIdKey() {
  return ['api', '/api/transport-click-send/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportClickSendIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-click-send']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-click-send'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportClickatellKey(
  options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-clickatell', keyArgs] as const
}

export function useGetApiTransportClickatell<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickatellKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-clickatell'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportClickatell<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickatellKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-clickatell'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportClickatellKey() {
  return ['api', '/api/transport-clickatell', 'POST'] as const
}

export function usePostApiTransportClickatell<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-clickatell']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-clickatell']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportClickatellKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-clickatell']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-clickatell']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-clickatell']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-clickatell']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-clickatell'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportClickatellIdKey(
  params: Parameters<(typeof client.api)['transport-clickatell']>[0],
) {
  return ['api', '/api/transport-clickatell/{id}', params] as const
}

export function useGetApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickatellIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-clickatell'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportClickatellIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-clickatell'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportClickatellIdKey() {
  return ['api', '/api/transport-clickatell/{id}', 'PUT'] as const
}

export function usePutApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportClickatellIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-clickatell'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportClickatellIdKey() {
  return ['api', '/api/transport-clickatell/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportClickatellIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-clickatell']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-clickatell'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportContactEveryoneKey(
  options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-contact-everyone', keyArgs] as const
}

export function useGetApiTransportContactEveryone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportContactEveryoneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-contact-everyone'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportContactEveryone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportContactEveryoneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-contact-everyone'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportContactEveryoneKey() {
  return ['api', '/api/transport-contact-everyone', 'POST'] as const
}

export function usePostApiTransportContactEveryone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportContactEveryoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-contact-everyone'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportContactEveryoneIdKey(
  params: Parameters<(typeof client.api)['transport-contact-everyone']>[0],
) {
  return ['api', '/api/transport-contact-everyone/{id}', params] as const
}

export function useGetApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportContactEveryoneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-contact-everyone'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportContactEveryoneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-contact-everyone'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportContactEveryoneIdKey() {
  return ['api', '/api/transport-contact-everyone/{id}', 'PUT'] as const
}

export function usePutApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-contact-everyone']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportContactEveryoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-contact-everyone']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-contact-everyone'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportContactEveryoneIdKey() {
  return ['api', '/api/transport-contact-everyone/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportContactEveryoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-contact-everyone'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportDiscordKey(
  options?: Parameters<(typeof client.api)['transport-discord']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-discord', keyArgs] as const
}

export function useGetApiTransportDiscord<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-discord']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportDiscordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-discord'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportDiscord<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-discord']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportDiscordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-discord'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportDiscordKey() {
  return ['api', '/api/transport-discord', 'POST'] as const
}

export function usePostApiTransportDiscord<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-discord']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-discord']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportDiscordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-discord']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-discord']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-discord']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-discord']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-discord'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportDiscordIdKey(
  params: Parameters<(typeof client.api)['transport-discord']>[0],
) {
  return ['api', '/api/transport-discord/{id}', params] as const
}

export function useGetApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-discord']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportDiscordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-discord'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-discord']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportDiscordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-discord'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportDiscordIdKey() {
  return ['api', '/api/transport-discord/{id}', 'PUT'] as const
}

export function usePutApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-discord']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportDiscordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-discord'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportDiscordIdKey() {
  return ['api', '/api/transport-discord/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-discord']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportDiscordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-discord'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportEmailKey(
  options?: Parameters<(typeof client.api)['transport-email']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-email', keyArgs] as const
}

export function useGetApiTransportEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-email']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-email'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-email']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-email'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportEmailKey() {
  return ['api', '/api/transport-email', 'POST'] as const
}

export function usePostApiTransportEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-email']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-email']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-email']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-email']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-email'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportEmailIdKey(
  params: Parameters<(typeof client.api)['transport-email']>[0],
) {
  return ['api', '/api/transport-email/{id}', params] as const
}

export function useGetApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-email']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEmailIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-email'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-email']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEmailIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-email'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportEmailIdKey() {
  return ['api', '/api/transport-email/{id}', 'PUT'] as const
}

export function usePutApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-email']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportEmailIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-email'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportEmailIdKey() {
  return ['api', '/api/transport-email/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-email']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportEmailIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-email'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportEngagespotKey(
  options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-engagespot', keyArgs] as const
}

export function useGetApiTransportEngagespot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEngagespotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-engagespot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportEngagespot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEngagespotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-engagespot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportEngagespotKey() {
  return ['api', '/api/transport-engagespot', 'POST'] as const
}

export function usePostApiTransportEngagespot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-engagespot']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-engagespot']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportEngagespotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-engagespot']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-engagespot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-engagespot']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-engagespot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-engagespot'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportEngagespotIdKey(
  params: Parameters<(typeof client.api)['transport-engagespot']>[0],
) {
  return ['api', '/api/transport-engagespot/{id}', params] as const
}

export function useGetApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEngagespotIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-engagespot'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEngagespotIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-engagespot'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportEngagespotIdKey() {
  return ['api', '/api/transport-engagespot/{id}', 'PUT'] as const
}

export function usePutApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportEngagespotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-engagespot'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportEngagespotIdKey() {
  return ['api', '/api/transport-engagespot/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportEngagespotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-engagespot']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-engagespot'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportEsendexKey(
  options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-esendex', keyArgs] as const
}

export function useGetApiTransportEsendex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEsendexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-esendex'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportEsendex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEsendexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-esendex'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportEsendexKey() {
  return ['api', '/api/transport-esendex', 'POST'] as const
}

export function usePostApiTransportEsendex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-esendex']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-esendex']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportEsendexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-esendex']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-esendex']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-esendex']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-esendex']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-esendex'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportEsendexIdKey(
  params: Parameters<(typeof client.api)['transport-esendex']>[0],
) {
  return ['api', '/api/transport-esendex/{id}', params] as const
}

export function useGetApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEsendexIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-esendex'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportEsendexIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-esendex'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportEsendexIdKey() {
  return ['api', '/api/transport-esendex/{id}', 'PUT'] as const
}

export function usePutApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportEsendexIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-esendex'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportEsendexIdKey() {
  return ['api', '/api/transport-esendex/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportEsendexIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-esendex'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportExpoKey(
  options?: Parameters<(typeof client.api)['transport-expo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-expo', keyArgs] as const
}

export function useGetApiTransportExpo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-expo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportExpoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-expo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportExpo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-expo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportExpoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-expo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportExpoKey() {
  return ['api', '/api/transport-expo', 'POST'] as const
}

export function usePostApiTransportExpo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-expo']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-expo']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportExpoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-expo']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-expo']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-expo']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-expo']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-expo'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportExpoIdKey(
  params: Parameters<(typeof client.api)['transport-expo']>[0],
) {
  return ['api', '/api/transport-expo/{id}', params] as const
}

export function useGetApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-expo']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportExpoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-expo'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-expo']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportExpoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-expo'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportExpoIdKey() {
  return ['api', '/api/transport-expo/{id}', 'PUT'] as const
}

export function usePutApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-expo']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportExpoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-expo'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportExpoIdKey() {
  return ['api', '/api/transport-expo/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-expo']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportExpoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-expo'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFirebaseKey(
  options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-firebase', keyArgs] as const
}

export function useGetApiTransportFirebase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFirebaseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-firebase'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFirebase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFirebaseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-firebase'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportFirebaseKey() {
  return ['api', '/api/transport-firebase', 'POST'] as const
}

export function usePostApiTransportFirebase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-firebase']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-firebase']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportFirebaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-firebase']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-firebase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-firebase']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-firebase']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-firebase'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFirebaseIdKey(
  params: Parameters<(typeof client.api)['transport-firebase']>[0],
) {
  return ['api', '/api/transport-firebase/{id}', params] as const
}

export function useGetApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFirebaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-firebase'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFirebaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-firebase'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportFirebaseIdKey() {
  return ['api', '/api/transport-firebase/{id}', 'PUT'] as const
}

export function usePutApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportFirebaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-firebase'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportFirebaseIdKey() {
  return ['api', '/api/transport-firebase/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportFirebaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-firebase'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFortySixElksKey(
  options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-forty-six-elks', keyArgs] as const
}

export function useGetApiTransportFortySixElks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFortySixElksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-forty-six-elks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFortySixElks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFortySixElksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-forty-six-elks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportFortySixElksKey() {
  return ['api', '/api/transport-forty-six-elks', 'POST'] as const
}

export function usePostApiTransportFortySixElks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportFortySixElksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-forty-six-elks'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFortySixElksIdKey(
  params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
) {
  return ['api', '/api/transport-forty-six-elks/{id}', params] as const
}

export function useGetApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFortySixElksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-forty-six-elks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFortySixElksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-forty-six-elks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportFortySixElksIdKey() {
  return ['api', '/api/transport-forty-six-elks/{id}', 'PUT'] as const
}

export function usePutApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportFortySixElksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-forty-six-elks'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportFortySixElksIdKey() {
  return ['api', '/api/transport-forty-six-elks/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportFortySixElksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-forty-six-elks'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFreeMobileKey(
  options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-free-mobile', keyArgs] as const
}

export function useGetApiTransportFreeMobile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreeMobileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-free-mobile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFreeMobile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreeMobileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-free-mobile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportFreeMobileKey() {
  return ['api', '/api/transport-free-mobile', 'POST'] as const
}

export function usePostApiTransportFreeMobile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-free-mobile']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-free-mobile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportFreeMobileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-free-mobile']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-free-mobile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-free-mobile']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-free-mobile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-free-mobile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFreeMobileIdKey(
  params: Parameters<(typeof client.api)['transport-free-mobile']>[0],
) {
  return ['api', '/api/transport-free-mobile/{id}', params] as const
}

export function useGetApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreeMobileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-free-mobile'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreeMobileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-free-mobile'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportFreeMobileIdKey() {
  return ['api', '/api/transport-free-mobile/{id}', 'PUT'] as const
}

export function usePutApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportFreeMobileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-free-mobile'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportFreeMobileIdKey() {
  return ['api', '/api/transport-free-mobile/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportFreeMobileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-free-mobile']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-free-mobile'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFreshdeskKey(
  options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-freshdesk', keyArgs] as const
}

export function useGetApiTransportFreshdesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreshdeskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-freshdesk'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFreshdesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreshdeskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-freshdesk'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportFreshdeskKey() {
  return ['api', '/api/transport-freshdesk', 'POST'] as const
}

export function usePostApiTransportFreshdesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-freshdesk']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-freshdesk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportFreshdeskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-freshdesk']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-freshdesk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-freshdesk']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-freshdesk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-freshdesk'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportFreshdeskIdKey(
  params: Parameters<(typeof client.api)['transport-freshdesk']>[0],
) {
  return ['api', '/api/transport-freshdesk/{id}', params] as const
}

export function useGetApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreshdeskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-freshdesk'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportFreshdeskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-freshdesk'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportFreshdeskIdKey() {
  return ['api', '/api/transport-freshdesk/{id}', 'PUT'] as const
}

export function usePutApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportFreshdeskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-freshdesk'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportFreshdeskIdKey() {
  return ['api', '/api/transport-freshdesk/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportFreshdeskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-freshdesk']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-freshdesk'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGatewayApiKey(
  options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gateway-api', keyArgs] as const
}

export function useGetApiTransportGatewayApi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGatewayApiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gateway-api'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGatewayApi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGatewayApiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gateway-api'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportGatewayApiKey() {
  return ['api', '/api/transport-gateway-api', 'POST'] as const
}

export function usePostApiTransportGatewayApi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-gateway-api']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-gateway-api']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportGatewayApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-gateway-api']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-gateway-api']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-gateway-api']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-gateway-api']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gateway-api'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGatewayApiIdKey(
  params: Parameters<(typeof client.api)['transport-gateway-api']>[0],
) {
  return ['api', '/api/transport-gateway-api/{id}', params] as const
}

export function useGetApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGatewayApiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gateway-api'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGatewayApiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gateway-api'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportGatewayApiIdKey() {
  return ['api', '/api/transport-gateway-api/{id}', 'PUT'] as const
}

export function usePutApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportGatewayApiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gateway-api'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportGatewayApiIdKey() {
  return ['api', '/api/transport-gateway-api/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportGatewayApiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-gateway-api']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gateway-api'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGitterKey(
  options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gitter', keyArgs] as const
}

export function useGetApiTransportGitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGitterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gitter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGitterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gitter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportGitterKey() {
  return ['api', '/api/transport-gitter', 'POST'] as const
}

export function usePostApiTransportGitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-gitter']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-gitter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportGitterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-gitter']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-gitter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-gitter']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-gitter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gitter'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGitterIdKey(
  params: Parameters<(typeof client.api)['transport-gitter']>[0],
) {
  return ['api', '/api/transport-gitter/{id}', params] as const
}

export function useGetApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGitterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gitter'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGitterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gitter'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportGitterIdKey() {
  return ['api', '/api/transport-gitter/{id}', 'PUT'] as const
}

export function usePutApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportGitterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gitter'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportGitterIdKey() {
  return ['api', '/api/transport-gitter/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportGitterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gitter'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGoogleChatKey(
  options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-google-chat', keyArgs] as const
}

export function useGetApiTransportGoogleChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGoogleChatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-google-chat'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGoogleChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGoogleChatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-google-chat'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportGoogleChatKey() {
  return ['api', '/api/transport-google-chat', 'POST'] as const
}

export function usePostApiTransportGoogleChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-google-chat']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-google-chat']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportGoogleChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-google-chat']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-google-chat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-google-chat']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-google-chat']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-google-chat'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGoogleChatIdKey(
  params: Parameters<(typeof client.api)['transport-google-chat']>[0],
) {
  return ['api', '/api/transport-google-chat/{id}', params] as const
}

export function useGetApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGoogleChatIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-google-chat'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGoogleChatIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-google-chat'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportGoogleChatIdKey() {
  return ['api', '/api/transport-google-chat/{id}', 'PUT'] as const
}

export function usePutApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportGoogleChatIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-google-chat'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportGoogleChatIdKey() {
  return ['api', '/api/transport-google-chat/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportGoogleChatIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-google-chat']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-google-chat'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGotifyKey(
  options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gotify', keyArgs] as const
}

export function useGetApiTransportGotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGotifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gotify'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGotifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gotify'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportGotifyKey() {
  return ['api', '/api/transport-gotify', 'POST'] as const
}

export function usePostApiTransportGotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-gotify']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-gotify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportGotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-gotify']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-gotify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-gotify']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-gotify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gotify'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportGotifyIdKey(
  params: Parameters<(typeof client.api)['transport-gotify']>[0],
) {
  return ['api', '/api/transport-gotify/{id}', params] as const
}

export function useGetApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGotifyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gotify'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportGotifyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-gotify'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportGotifyIdKey() {
  return ['api', '/api/transport-gotify/{id}', 'PUT'] as const
}

export function usePutApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportGotifyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gotify'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportGotifyIdKey() {
  return ['api', '/api/transport-gotify/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportGotifyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-gotify'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportHelpScoutKey(
  options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-help-scout', keyArgs] as const
}

export function useGetApiTransportHelpScout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportHelpScoutKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-help-scout'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportHelpScout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportHelpScoutKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-help-scout'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportHelpScoutKey() {
  return ['api', '/api/transport-help-scout', 'POST'] as const
}

export function usePostApiTransportHelpScout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-help-scout']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-help-scout']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportHelpScoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-help-scout']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-help-scout']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-help-scout']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-help-scout']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-help-scout'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportHelpScoutIdKey(
  params: Parameters<(typeof client.api)['transport-help-scout']>[0],
) {
  return ['api', '/api/transport-help-scout/{id}', params] as const
}

export function useGetApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportHelpScoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-help-scout'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportHelpScoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-help-scout'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportHelpScoutIdKey() {
  return ['api', '/api/transport-help-scout/{id}', 'PUT'] as const
}

export function usePutApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportHelpScoutIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-help-scout'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportHelpScoutIdKey() {
  return ['api', '/api/transport-help-scout/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportHelpScoutIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-help-scout']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-help-scout'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportInfobipKey(
  options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-infobip', keyArgs] as const
}

export function useGetApiTransportInfobip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportInfobipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-infobip'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportInfobip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportInfobipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-infobip'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportInfobipKey() {
  return ['api', '/api/transport-infobip', 'POST'] as const
}

export function usePostApiTransportInfobip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-infobip']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-infobip']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportInfobipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-infobip']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-infobip']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-infobip']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-infobip']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-infobip'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportInfobipIdKey(
  params: Parameters<(typeof client.api)['transport-infobip']>[0],
) {
  return ['api', '/api/transport-infobip/{id}', params] as const
}

export function useGetApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportInfobipIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-infobip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportInfobipIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-infobip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportInfobipIdKey() {
  return ['api', '/api/transport-infobip/{id}', 'PUT'] as const
}

export function usePutApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportInfobipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-infobip'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportInfobipIdKey() {
  return ['api', '/api/transport-infobip/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportInfobipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-infobip'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportIqsmsKey(
  options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-iqsms', keyArgs] as const
}

export function useGetApiTransportIqsms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportIqsmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-iqsms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportIqsms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportIqsmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-iqsms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportIqsmsKey() {
  return ['api', '/api/transport-iqsms', 'POST'] as const
}

export function usePostApiTransportIqsms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-iqsms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-iqsms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportIqsmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-iqsms']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-iqsms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-iqsms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-iqsms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-iqsms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportIqsmsIdKey(
  params: Parameters<(typeof client.api)['transport-iqsms']>[0],
) {
  return ['api', '/api/transport-iqsms/{id}', params] as const
}

export function useGetApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportIqsmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-iqsms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportIqsmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-iqsms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportIqsmsIdKey() {
  return ['api', '/api/transport-iqsms/{id}', 'PUT'] as const
}

export function usePutApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportIqsmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-iqsms'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportIqsmsIdKey() {
  return ['api', '/api/transport-iqsms/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportIqsmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-iqsms'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportKazInfoTehKey(
  options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-kaz-info-teh', keyArgs] as const
}

export function useGetApiTransportKazInfoTeh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportKazInfoTehKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-kaz-info-teh'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportKazInfoTeh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportKazInfoTehKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-kaz-info-teh'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportKazInfoTehKey() {
  return ['api', '/api/transport-kaz-info-teh', 'POST'] as const
}

export function usePostApiTransportKazInfoTeh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportKazInfoTehKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-kaz-info-teh'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportKazInfoTehIdKey(
  params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
) {
  return ['api', '/api/transport-kaz-info-teh/{id}', params] as const
}

export function useGetApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportKazInfoTehIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-kaz-info-teh'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportKazInfoTehIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-kaz-info-teh'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportKazInfoTehIdKey() {
  return ['api', '/api/transport-kaz-info-teh/{id}', 'PUT'] as const
}

export function usePutApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportKazInfoTehIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-kaz-info-teh'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportKazInfoTehIdKey() {
  return ['api', '/api/transport-kaz-info-teh/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportKazInfoTehIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-kaz-info-teh'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportLightSmsKey(
  options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-light-sms', keyArgs] as const
}

export function useGetApiTransportLightSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLightSmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-light-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportLightSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLightSmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-light-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportLightSmsKey() {
  return ['api', '/api/transport-light-sms', 'POST'] as const
}

export function usePostApiTransportLightSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-light-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-light-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportLightSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-light-sms']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-light-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-light-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-light-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-light-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportLightSmsIdKey(
  params: Parameters<(typeof client.api)['transport-light-sms']>[0],
) {
  return ['api', '/api/transport-light-sms/{id}', params] as const
}

export function useGetApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLightSmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-light-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLightSmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-light-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportLightSmsIdKey() {
  return ['api', '/api/transport-light-sms/{id}', 'PUT'] as const
}

export function usePutApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportLightSmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-light-sms'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportLightSmsIdKey() {
  return ['api', '/api/transport-light-sms/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportLightSmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-light-sms']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-light-sms'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportLineNotifyKey(
  options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-line-notify', keyArgs] as const
}

export function useGetApiTransportLineNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLineNotifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-line-notify'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportLineNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLineNotifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-line-notify'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportLineNotifyKey() {
  return ['api', '/api/transport-line-notify', 'POST'] as const
}

export function usePostApiTransportLineNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-line-notify']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-line-notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportLineNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-line-notify']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-line-notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-line-notify']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-line-notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-line-notify'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportLineNotifyIdKey(
  params: Parameters<(typeof client.api)['transport-line-notify']>[0],
) {
  return ['api', '/api/transport-line-notify/{id}', params] as const
}

export function useGetApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLineNotifyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-line-notify'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLineNotifyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-line-notify'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportLineNotifyIdKey() {
  return ['api', '/api/transport-line-notify/{id}', 'PUT'] as const
}

export function usePutApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportLineNotifyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-line-notify'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportLineNotifyIdKey() {
  return ['api', '/api/transport-line-notify/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportLineNotifyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-line-notify']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-line-notify'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportLinkedInKey(
  options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-linked-in', keyArgs] as const
}

export function useGetApiTransportLinkedIn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLinkedInKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-linked-in'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportLinkedIn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLinkedInKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-linked-in'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportLinkedInKey() {
  return ['api', '/api/transport-linked-in', 'POST'] as const
}

export function usePostApiTransportLinkedIn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-linked-in']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-linked-in']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportLinkedInKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-linked-in']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-linked-in']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-linked-in']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-linked-in']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-linked-in'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportLinkedInIdKey(
  params: Parameters<(typeof client.api)['transport-linked-in']>[0],
) {
  return ['api', '/api/transport-linked-in/{id}', params] as const
}

export function useGetApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLinkedInIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-linked-in'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportLinkedInIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-linked-in'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportLinkedInIdKey() {
  return ['api', '/api/transport-linked-in/{id}', 'PUT'] as const
}

export function usePutApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportLinkedInIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-linked-in'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportLinkedInIdKey() {
  return ['api', '/api/transport-linked-in/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportLinkedInIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-linked-in']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-linked-in'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMailjetKey(
  options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mailjet', keyArgs] as const
}

export function useGetApiTransportMailjet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMailjetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mailjet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMailjet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMailjetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mailjet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMailjetKey() {
  return ['api', '/api/transport-mailjet', 'POST'] as const
}

export function usePostApiTransportMailjet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-mailjet']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mailjet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMailjetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-mailjet']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-mailjet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-mailjet']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mailjet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mailjet'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMailjetIdKey(
  params: Parameters<(typeof client.api)['transport-mailjet']>[0],
) {
  return ['api', '/api/transport-mailjet/{id}', params] as const
}

export function useGetApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMailjetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mailjet'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMailjetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mailjet'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMailjetIdKey() {
  return ['api', '/api/transport-mailjet/{id}', 'PUT'] as const
}

export function usePutApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMailjetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mailjet'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMailjetIdKey() {
  return ['api', '/api/transport-mailjet/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMailjetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mailjet'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMastodonKey(
  options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mastodon', keyArgs] as const
}

export function useGetApiTransportMastodon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMastodonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mastodon'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMastodon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMastodonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mastodon'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMastodonKey() {
  return ['api', '/api/transport-mastodon', 'POST'] as const
}

export function usePostApiTransportMastodon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-mastodon']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mastodon']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMastodonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-mastodon']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-mastodon']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-mastodon']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mastodon']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mastodon'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMastodonIdKey(
  params: Parameters<(typeof client.api)['transport-mastodon']>[0],
) {
  return ['api', '/api/transport-mastodon/{id}', params] as const
}

export function useGetApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMastodonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mastodon'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMastodonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mastodon'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMastodonIdKey() {
  return ['api', '/api/transport-mastodon/{id}', 'PUT'] as const
}

export function usePutApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMastodonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mastodon'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMastodonIdKey() {
  return ['api', '/api/transport-mastodon/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMastodonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mastodon'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMattermostKey(
  options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mattermost', keyArgs] as const
}

export function useGetApiTransportMattermost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMattermostKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mattermost'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMattermost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMattermostKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mattermost'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMattermostKey() {
  return ['api', '/api/transport-mattermost', 'POST'] as const
}

export function usePostApiTransportMattermost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-mattermost']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mattermost']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMattermostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-mattermost']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-mattermost']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-mattermost']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mattermost']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mattermost'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMattermostIdKey(
  params: Parameters<(typeof client.api)['transport-mattermost']>[0],
) {
  return ['api', '/api/transport-mattermost/{id}', params] as const
}

export function useGetApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMattermostIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mattermost'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMattermostIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mattermost'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMattermostIdKey() {
  return ['api', '/api/transport-mattermost/{id}', 'PUT'] as const
}

export function usePutApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMattermostIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mattermost'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMattermostIdKey() {
  return ['api', '/api/transport-mattermost/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMattermostIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-mattermost']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mattermost'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMercureKey(
  options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mercure', keyArgs] as const
}

export function useGetApiTransportMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMercureKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mercure'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMercureKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mercure'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMercureKey() {
  return ['api', '/api/transport-mercure', 'POST'] as const
}

export function usePostApiTransportMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-mercure']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mercure']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMercureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-mercure']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-mercure']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-mercure']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mercure']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mercure'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMercureIdKey(
  params: Parameters<(typeof client.api)['transport-mercure']>[0],
) {
  return ['api', '/api/transport-mercure/{id}', params] as const
}

export function useGetApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMercureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mercure'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMercureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mercure'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMercureIdKey() {
  return ['api', '/api/transport-mercure/{id}', 'PUT'] as const
}

export function usePutApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMercureIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mercure'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMercureIdKey() {
  return ['api', '/api/transport-mercure/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMercureIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mercure'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMessageBirdKey(
  options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-message-bird', keyArgs] as const
}

export function useGetApiTransportMessageBird<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageBirdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-message-bird'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMessageBird<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageBirdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-message-bird'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMessageBirdKey() {
  return ['api', '/api/transport-message-bird', 'POST'] as const
}

export function usePostApiTransportMessageBird<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-message-bird']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-message-bird']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMessageBirdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-message-bird']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-message-bird']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-message-bird']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-message-bird']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-message-bird'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMessageBirdIdKey(
  params: Parameters<(typeof client.api)['transport-message-bird']>[0],
) {
  return ['api', '/api/transport-message-bird/{id}', params] as const
}

export function useGetApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageBirdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-message-bird'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageBirdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-message-bird'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMessageBirdIdKey() {
  return ['api', '/api/transport-message-bird/{id}', 'PUT'] as const
}

export function usePutApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMessageBirdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-bird']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-message-bird'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMessageBirdIdKey() {
  return ['api', '/api/transport-message-bird/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMessageBirdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-message-bird']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-bird']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-message-bird'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMessageMediaKey(
  options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-message-media', keyArgs] as const
}

export function useGetApiTransportMessageMedia<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageMediaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-message-media'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMessageMedia<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageMediaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-message-media'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMessageMediaKey() {
  return ['api', '/api/transport-message-media', 'POST'] as const
}

export function usePostApiTransportMessageMedia<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-message-media']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-message-media']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMessageMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-message-media']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-message-media']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-message-media']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-message-media']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-message-media'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMessageMediaIdKey(
  params: Parameters<(typeof client.api)['transport-message-media']>[0],
) {
  return ['api', '/api/transport-message-media/{id}', params] as const
}

export function useGetApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageMediaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-message-media'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMessageMediaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-message-media'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMessageMediaIdKey() {
  return ['api', '/api/transport-message-media/{id}', 'PUT'] as const
}

export function usePutApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMessageMediaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-media']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-message-media'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMessageMediaIdKey() {
  return ['api', '/api/transport-message-media/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-message-media']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMessageMediaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-message-media']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-message-media']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-media']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-message-media'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMicrosoftTeamsKey(
  options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-microsoft-teams', keyArgs] as const
}

export function useGetApiTransportMicrosoftTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMicrosoftTeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-microsoft-teams'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMicrosoftTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMicrosoftTeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-microsoft-teams'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMicrosoftTeamsKey() {
  return ['api', '/api/transport-microsoft-teams', 'POST'] as const
}

export function usePostApiTransportMicrosoftTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMicrosoftTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-microsoft-teams'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMicrosoftTeamsIdKey(
  params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
) {
  return ['api', '/api/transport-microsoft-teams/{id}', params] as const
}

export function useGetApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMicrosoftTeamsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-microsoft-teams'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMicrosoftTeamsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-microsoft-teams'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMicrosoftTeamsIdKey() {
  return ['api', '/api/transport-microsoft-teams/{id}', 'PUT'] as const
}

export function usePutApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMicrosoftTeamsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-microsoft-teams'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMicrosoftTeamsIdKey() {
  return ['api', '/api/transport-microsoft-teams/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMicrosoftTeamsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-microsoft-teams'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMobytKey(
  options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mobyt', keyArgs] as const
}

export function useGetApiTransportMobyt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMobytKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mobyt'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMobyt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMobytKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mobyt'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportMobytKey() {
  return ['api', '/api/transport-mobyt', 'POST'] as const
}

export function usePostApiTransportMobyt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-mobyt']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mobyt']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportMobytKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-mobyt']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-mobyt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-mobyt']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mobyt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mobyt'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportMobytIdKey(
  params: Parameters<(typeof client.api)['transport-mobyt']>[0],
) {
  return ['api', '/api/transport-mobyt/{id}', params] as const
}

export function useGetApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMobytIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mobyt'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportMobytIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-mobyt'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportMobytIdKey() {
  return ['api', '/api/transport-mobyt/{id}', 'PUT'] as const
}

export function usePutApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportMobytIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mobyt'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportMobytIdKey() {
  return ['api', '/api/transport-mobyt/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportMobytIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-mobyt'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOctopushKey(
  options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-octopush', keyArgs] as const
}

export function useGetApiTransportOctopush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOctopushKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-octopush'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOctopush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOctopushKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-octopush'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportOctopushKey() {
  return ['api', '/api/transport-octopush', 'POST'] as const
}

export function usePostApiTransportOctopush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-octopush']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-octopush']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportOctopushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-octopush']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-octopush']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-octopush']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-octopush']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-octopush'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOctopushIdKey(
  params: Parameters<(typeof client.api)['transport-octopush']>[0],
) {
  return ['api', '/api/transport-octopush/{id}', params] as const
}

export function useGetApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOctopushIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-octopush'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOctopushIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-octopush'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportOctopushIdKey() {
  return ['api', '/api/transport-octopush/{id}', 'PUT'] as const
}

export function usePutApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportOctopushIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-octopush'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportOctopushIdKey() {
  return ['api', '/api/transport-octopush/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportOctopushIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-octopush'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOneSignalKey(
  options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-one-signal', keyArgs] as const
}

export function useGetApiTransportOneSignal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOneSignalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-one-signal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOneSignal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOneSignalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-one-signal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportOneSignalKey() {
  return ['api', '/api/transport-one-signal', 'POST'] as const
}

export function usePostApiTransportOneSignal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-one-signal']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-one-signal']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportOneSignalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-one-signal']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-one-signal']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-one-signal']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-one-signal']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-one-signal'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOneSignalIdKey(
  params: Parameters<(typeof client.api)['transport-one-signal']>[0],
) {
  return ['api', '/api/transport-one-signal/{id}', params] as const
}

export function useGetApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOneSignalIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-one-signal'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOneSignalIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-one-signal'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportOneSignalIdKey() {
  return ['api', '/api/transport-one-signal/{id}', 'PUT'] as const
}

export function usePutApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportOneSignalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-one-signal'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportOneSignalIdKey() {
  return ['api', '/api/transport-one-signal/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportOneSignalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-one-signal']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-one-signal'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOpsgenieKey(
  options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-opsgenie', keyArgs] as const
}

export function useGetApiTransportOpsgenie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOpsgenieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-opsgenie'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOpsgenie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOpsgenieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-opsgenie'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportOpsgenieKey() {
  return ['api', '/api/transport-opsgenie', 'POST'] as const
}

export function usePostApiTransportOpsgenie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-opsgenie']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-opsgenie']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportOpsgenieKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-opsgenie']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-opsgenie']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-opsgenie']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-opsgenie']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-opsgenie'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOpsgenieIdKey(
  params: Parameters<(typeof client.api)['transport-opsgenie']>[0],
) {
  return ['api', '/api/transport-opsgenie/{id}', params] as const
}

export function useGetApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOpsgenieIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-opsgenie'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOpsgenieIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-opsgenie'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportOpsgenieIdKey() {
  return ['api', '/api/transport-opsgenie/{id}', 'PUT'] as const
}

export function usePutApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportOpsgenieIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-opsgenie'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportOpsgenieIdKey() {
  return ['api', '/api/transport-opsgenie/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportOpsgenieIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-opsgenie'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOrangeSmsKey(
  options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-orange-sms', keyArgs] as const
}

export function useGetApiTransportOrangeSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOrangeSmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-orange-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOrangeSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOrangeSmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-orange-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportOrangeSmsKey() {
  return ['api', '/api/transport-orange-sms', 'POST'] as const
}

export function usePostApiTransportOrangeSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-orange-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-orange-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportOrangeSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-orange-sms']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-orange-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-orange-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-orange-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-orange-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOrangeSmsIdKey(
  params: Parameters<(typeof client.api)['transport-orange-sms']>[0],
) {
  return ['api', '/api/transport-orange-sms/{id}', params] as const
}

export function useGetApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOrangeSmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-orange-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOrangeSmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-orange-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportOrangeSmsIdKey() {
  return ['api', '/api/transport-orange-sms/{id}', 'PUT'] as const
}

export function usePutApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportOrangeSmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-orange-sms'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportOrangeSmsIdKey() {
  return ['api', '/api/transport-orange-sms/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportOrangeSmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-orange-sms']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-orange-sms'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOvhCloudKey(
  options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-ovh-cloud', keyArgs] as const
}

export function useGetApiTransportOvhCloud<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOvhCloudKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-ovh-cloud'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOvhCloud<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOvhCloudKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-ovh-cloud'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportOvhCloudKey() {
  return ['api', '/api/transport-ovh-cloud', 'POST'] as const
}

export function usePostApiTransportOvhCloud<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportOvhCloudKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-ovh-cloud'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportOvhCloudIdKey(
  params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
) {
  return ['api', '/api/transport-ovh-cloud/{id}', params] as const
}

export function useGetApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOvhCloudIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-ovh-cloud'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportOvhCloudIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-ovh-cloud'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportOvhCloudIdKey() {
  return ['api', '/api/transport-ovh-cloud/{id}', 'PUT'] as const
}

export function usePutApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportOvhCloudIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-ovh-cloud'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportOvhCloudIdKey() {
  return ['api', '/api/transport-ovh-cloud/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportOvhCloudIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-ovh-cloud'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPagerDutyKey(
  options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pager-duty', keyArgs] as const
}

export function useGetApiTransportPagerDuty<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerDutyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-duty'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPagerDuty<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerDutyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-duty'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportPagerDutyKey() {
  return ['api', '/api/transport-pager-duty', 'POST'] as const
}

export function usePostApiTransportPagerDuty<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-pager-duty']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pager-duty']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportPagerDutyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-pager-duty']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-pager-duty']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-pager-duty']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pager-duty']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pager-duty'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPagerDutyIdKey(
  params: Parameters<(typeof client.api)['transport-pager-duty']>[0],
) {
  return ['api', '/api/transport-pager-duty/{id}', params] as const
}

export function useGetApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerDutyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-duty'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerDutyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-duty'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportPagerDutyIdKey() {
  return ['api', '/api/transport-pager-duty/{id}', 'PUT'] as const
}

export function usePutApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportPagerDutyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pager-duty'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportPagerDutyIdKey() {
  return ['api', '/api/transport-pager-duty/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportPagerDutyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-pager-duty']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pager-duty'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPagerTreeKey(
  options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pager-tree', keyArgs] as const
}

export function useGetApiTransportPagerTree<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerTreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-tree'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPagerTree<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerTreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-tree'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportPagerTreeKey() {
  return ['api', '/api/transport-pager-tree', 'POST'] as const
}

export function usePostApiTransportPagerTree<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-pager-tree']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pager-tree']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportPagerTreeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-pager-tree']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-pager-tree']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-pager-tree']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pager-tree']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pager-tree'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPagerTreeIdKey(
  params: Parameters<(typeof client.api)['transport-pager-tree']>[0],
) {
  return ['api', '/api/transport-pager-tree/{id}', params] as const
}

export function useGetApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerTreeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-tree'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPagerTreeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pager-tree'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportPagerTreeIdKey() {
  return ['api', '/api/transport-pager-tree/{id}', 'PUT'] as const
}

export function usePutApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportPagerTreeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pager-tree'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportPagerTreeIdKey() {
  return ['api', '/api/transport-pager-tree/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportPagerTreeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-pager-tree']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pager-tree'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPlivoKey(
  options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-plivo', keyArgs] as const
}

export function useGetApiTransportPlivo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPlivoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-plivo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPlivo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPlivoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-plivo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportPlivoKey() {
  return ['api', '/api/transport-plivo', 'POST'] as const
}

export function usePostApiTransportPlivo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-plivo']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-plivo']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportPlivoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-plivo']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-plivo']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-plivo']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-plivo']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-plivo'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPlivoIdKey(
  params: Parameters<(typeof client.api)['transport-plivo']>[0],
) {
  return ['api', '/api/transport-plivo/{id}', params] as const
}

export function useGetApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPlivoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-plivo'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPlivoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-plivo'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportPlivoIdKey() {
  return ['api', '/api/transport-plivo/{id}', 'PUT'] as const
}

export function usePutApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportPlivoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-plivo'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportPlivoIdKey() {
  return ['api', '/api/transport-plivo/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportPlivoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-plivo'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPushbulletKey(
  options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushbullet', keyArgs] as const
}

export function useGetApiTransportPushbullet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushbulletKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushbullet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPushbullet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushbulletKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushbullet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportPushbulletKey() {
  return ['api', '/api/transport-pushbullet', 'POST'] as const
}

export function usePostApiTransportPushbullet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-pushbullet']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pushbullet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportPushbulletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-pushbullet']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-pushbullet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-pushbullet']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pushbullet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushbullet'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPushbulletIdKey(
  params: Parameters<(typeof client.api)['transport-pushbullet']>[0],
) {
  return ['api', '/api/transport-pushbullet/{id}', params] as const
}

export function useGetApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushbulletIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushbullet'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushbulletIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushbullet'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportPushbulletIdKey() {
  return ['api', '/api/transport-pushbullet/{id}', 'PUT'] as const
}

export function usePutApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportPushbulletIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushbullet'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportPushbulletIdKey() {
  return ['api', '/api/transport-pushbullet/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportPushbulletIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-pushbullet']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushbullet'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPushoverKey(
  options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushover', keyArgs] as const
}

export function useGetApiTransportPushover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushoverKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushover'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPushover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushoverKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushover'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportPushoverKey() {
  return ['api', '/api/transport-pushover', 'POST'] as const
}

export function usePostApiTransportPushover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-pushover']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pushover']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportPushoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-pushover']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-pushover']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-pushover']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pushover']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushover'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPushoverIdKey(
  params: Parameters<(typeof client.api)['transport-pushover']>[0],
) {
  return ['api', '/api/transport-pushover/{id}', params] as const
}

export function useGetApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushoverIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushover'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushoverIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushover'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportPushoverIdKey() {
  return ['api', '/api/transport-pushover/{id}', 'PUT'] as const
}

export function usePutApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportPushoverIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushover'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportPushoverIdKey() {
  return ['api', '/api/transport-pushover/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportPushoverIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushover'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPushyKey(
  options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushy', keyArgs] as const
}

export function useGetApiTransportPushy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPushy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportPushyKey() {
  return ['api', '/api/transport-pushy', 'POST'] as const
}

export function usePostApiTransportPushy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-pushy']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pushy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportPushyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-pushy']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-pushy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-pushy']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pushy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushy'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportPushyIdKey(
  params: Parameters<(typeof client.api)['transport-pushy']>[0],
) {
  return ['api', '/api/transport-pushy/{id}', params] as const
}

export function useGetApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushy'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportPushyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-pushy'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportPushyIdKey() {
  return ['api', '/api/transport-pushy/{id}', 'PUT'] as const
}

export function usePutApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportPushyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushy'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportPushyIdKey() {
  return ['api', '/api/transport-pushy/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportPushyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-pushy'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportRingCentralKey(
  options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-ring-central', keyArgs] as const
}

export function useGetApiTransportRingCentral<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRingCentralKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-ring-central'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportRingCentral<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRingCentralKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-ring-central'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportRingCentralKey() {
  return ['api', '/api/transport-ring-central', 'POST'] as const
}

export function usePostApiTransportRingCentral<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-ring-central']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-ring-central']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportRingCentralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-ring-central']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-ring-central']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-ring-central']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-ring-central']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-ring-central'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportRingCentralIdKey(
  params: Parameters<(typeof client.api)['transport-ring-central']>[0],
) {
  return ['api', '/api/transport-ring-central/{id}', params] as const
}

export function useGetApiTransportRingCentralId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRingCentralIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-ring-central'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportRingCentralId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRingCentralIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-ring-central'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportRingCentralIdKey() {
  return ['api', '/api/transport-ring-central/{id}', 'PUT'] as const
}

export function usePutApiTransportRingCentralId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportRingCentralIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-ring-central']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-ring-central'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportRingCentralIdKey() {
  return ['api', '/api/transport-ring-central/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportRingCentralId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportRingCentralIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-ring-central']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-ring-central']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-ring-central'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportRocketChatKey(
  options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-rocket-chat', keyArgs] as const
}

export function useGetApiTransportRocketChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRocketChatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-rocket-chat'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportRocketChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRocketChatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-rocket-chat'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportRocketChatKey() {
  return ['api', '/api/transport-rocket-chat', 'POST'] as const
}

export function usePostApiTransportRocketChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportRocketChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-rocket-chat'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportRocketChatIdKey(
  params: Parameters<(typeof client.api)['transport-rocket-chat']>[0],
) {
  return ['api', '/api/transport-rocket-chat/{id}', params] as const
}

export function useGetApiTransportRocketChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRocketChatIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-rocket-chat'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportRocketChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportRocketChatIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-rocket-chat'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportRocketChatIdKey() {
  return ['api', '/api/transport-rocket-chat/{id}', 'PUT'] as const
}

export function usePutApiTransportRocketChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportRocketChatIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-rocket-chat'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportRocketChatIdKey() {
  return ['api', '/api/transport-rocket-chat/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportRocketChatId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportRocketChatIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-rocket-chat'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSendberryKey(
  options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sendberry', keyArgs] as const
}

export function useGetApiTransportSendberry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendberryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendberry'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSendberry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendberryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendberry'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSendberryKey() {
  return ['api', '/api/transport-sendberry', 'POST'] as const
}

export function usePostApiTransportSendberry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-sendberry']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sendberry']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSendberryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-sendberry']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-sendberry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-sendberry']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sendberry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sendberry'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSendberryIdKey(
  params: Parameters<(typeof client.api)['transport-sendberry']>[0],
) {
  return ['api', '/api/transport-sendberry/{id}', params] as const
}

export function useGetApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendberryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendberry'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendberryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendberry'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSendberryIdKey() {
  return ['api', '/api/transport-sendberry/{id}', 'PUT'] as const
}

export function usePutApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSendberryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sendberry'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSendberryIdKey() {
  return ['api', '/api/transport-sendberry/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSendberryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sendberry']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sendberry'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSendinblueKey(
  options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sendinblue', keyArgs] as const
}

export function useGetApiTransportSendinblue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendinblueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendinblue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSendinblue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendinblueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendinblue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSendinblueKey() {
  return ['api', '/api/transport-sendinblue', 'POST'] as const
}

export function usePostApiTransportSendinblue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-sendinblue']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sendinblue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSendinblueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-sendinblue']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-sendinblue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-sendinblue']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sendinblue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sendinblue'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSendinblueIdKey(
  params: Parameters<(typeof client.api)['transport-sendinblue']>[0],
) {
  return ['api', '/api/transport-sendinblue/{id}', params] as const
}

export function useGetApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendinblueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendinblue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSendinblueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sendinblue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSendinblueIdKey() {
  return ['api', '/api/transport-sendinblue/{id}', 'PUT'] as const
}

export function usePutApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSendinblueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sendinblue'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSendinblueIdKey() {
  return ['api', '/api/transport-sendinblue/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSendinblueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sendinblue']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sendinblue'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSimpleTextinKey(
  options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-simple-textin', keyArgs] as const
}

export function useGetApiTransportSimpleTextin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSimpleTextinKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-simple-textin'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSimpleTextin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSimpleTextinKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-simple-textin'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSimpleTextinKey() {
  return ['api', '/api/transport-simple-textin', 'POST'] as const
}

export function usePostApiTransportSimpleTextin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-simple-textin']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-simple-textin']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSimpleTextinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-simple-textin']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-simple-textin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-simple-textin']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-simple-textin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-simple-textin'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSimpleTextinIdKey(
  params: Parameters<(typeof client.api)['transport-simple-textin']>[0],
) {
  return ['api', '/api/transport-simple-textin/{id}', params] as const
}

export function useGetApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSimpleTextinIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-simple-textin'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSimpleTextinIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['transport-simple-textin'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSimpleTextinIdKey() {
  return ['api', '/api/transport-simple-textin/{id}', 'PUT'] as const
}

export function usePutApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSimpleTextinIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-simple-textin']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-simple-textin'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSimpleTextinIdKey() {
  return ['api', '/api/transport-simple-textin/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-simple-textin']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSimpleTextinIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['transport-simple-textin']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-simple-textin']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-simple-textin']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-simple-textin'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSinchKey(
  options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sinch', keyArgs] as const
}

export function useGetApiTransportSinch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSinchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sinch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSinch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSinchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sinch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSinchKey() {
  return ['api', '/api/transport-sinch', 'POST'] as const
}

export function usePostApiTransportSinch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-sinch']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sinch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSinchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-sinch']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-sinch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-sinch']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sinch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sinch'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSinchIdKey(
  params: Parameters<(typeof client.api)['transport-sinch']>[0],
) {
  return ['api', '/api/transport-sinch/{id}', params] as const
}

export function useGetApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSinchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sinch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSinchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sinch'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSinchIdKey() {
  return ['api', '/api/transport-sinch/{id}', 'PUT'] as const
}

export function usePutApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSinchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sinch'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSinchIdKey() {
  return ['api', '/api/transport-sinch/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSinchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sinch'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSlackKey(
  options?: Parameters<(typeof client.api)['transport-slack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-slack', keyArgs] as const
}

export function useGetApiTransportSlack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-slack']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSlackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-slack'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSlack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-slack']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSlackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-slack'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSlackKey() {
  return ['api', '/api/transport-slack', 'POST'] as const
}

export function usePostApiTransportSlack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-slack']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-slack']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSlackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-slack']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-slack']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-slack']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-slack']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-slack'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSlackIdKey(
  params: Parameters<(typeof client.api)['transport-slack']>[0],
) {
  return ['api', '/api/transport-slack/{id}', params] as const
}

export function useGetApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-slack']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSlackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-slack'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-slack']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSlackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-slack'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSlackIdKey() {
  return ['api', '/api/transport-slack/{id}', 'PUT'] as const
}

export function usePutApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-slack']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSlackIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-slack'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSlackIdKey() {
  return ['api', '/api/transport-slack/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-slack']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSlackIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-slack'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsBiurasKey(
  options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms-biuras', keyArgs] as const
}

export function useGetApiTransportSmsBiuras<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsBiurasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-biuras'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsBiuras<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsBiurasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-biuras'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSmsBiurasKey() {
  return ['api', '/api/transport-sms-biuras', 'POST'] as const
}

export function usePostApiTransportSmsBiuras<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSmsBiurasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms-biuras'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsBiurasIdKey(
  params: Parameters<(typeof client.api)['transport-sms-biuras']>[0],
) {
  return ['api', '/api/transport-sms-biuras/{id}', params] as const
}

export function useGetApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsBiurasIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-biuras'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsBiurasIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-biuras'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSmsBiurasIdKey() {
  return ['api', '/api/transport-sms-biuras/{id}', 'PUT'] as const
}

export function usePutApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSmsBiurasIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms-biuras'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSmsBiurasIdKey() {
  return ['api', '/api/transport-sms-biuras/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSmsBiurasIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms-biuras'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsFactorKey(
  options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms-factor', keyArgs] as const
}

export function useGetApiTransportSmsFactor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsFactorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-factor'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsFactor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsFactorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-factor'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSmsFactorKey() {
  return ['api', '/api/transport-sms-factor', 'POST'] as const
}

export function usePostApiTransportSmsFactor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-sms-factor']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sms-factor']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSmsFactorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-sms-factor']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-sms-factor']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-sms-factor']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sms-factor']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms-factor'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsFactorIdKey(
  params: Parameters<(typeof client.api)['transport-sms-factor']>[0],
) {
  return ['api', '/api/transport-sms-factor/{id}', params] as const
}

export function useGetApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsFactorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-factor'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsFactorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms-factor'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSmsFactorIdKey() {
  return ['api', '/api/transport-sms-factor/{id}', 'PUT'] as const
}

export function usePutApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSmsFactorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms-factor'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSmsFactorIdKey() {
  return ['api', '/api/transport-sms-factor/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSmsFactorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sms-factor']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms-factor'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSms77Key(
  options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms77', keyArgs] as const
}

export function useGetApiTransportSms77<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSms77Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms77'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSms77<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSms77Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms77'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSms77Key() {
  return ['api', '/api/transport-sms77', 'POST'] as const
}

export function usePostApiTransportSms77<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-sms77']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sms77']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSms77Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-sms77']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-sms77']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-sms77']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sms77']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms77'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSms77IdKey(
  params: Parameters<(typeof client.api)['transport-sms77']>[0],
) {
  return ['api', '/api/transport-sms77/{id}', params] as const
}

export function useGetApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSms77IdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms77'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSms77IdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-sms77'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSms77IdKey() {
  return ['api', '/api/transport-sms77/{id}', 'PUT'] as const
}

export function usePutApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSms77IdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms77'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSms77IdKey() {
  return ['api', '/api/transport-sms77/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSms77IdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-sms77'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsapiKey(
  options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsapi', keyArgs] as const
}

export function useGetApiTransportSmsapi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsapiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsapi'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsapi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsapiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsapi'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSmsapiKey() {
  return ['api', '/api/transport-smsapi', 'POST'] as const
}

export function usePostApiTransportSmsapi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-smsapi']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-smsapi']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSmsapiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-smsapi']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-smsapi']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-smsapi']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-smsapi']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsapi'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsapiIdKey(
  params: Parameters<(typeof client.api)['transport-smsapi']>[0],
) {
  return ['api', '/api/transport-smsapi/{id}', params] as const
}

export function useGetApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsapiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsapi'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsapiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsapi'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSmsapiIdKey() {
  return ['api', '/api/transport-smsapi/{id}', 'PUT'] as const
}

export function usePutApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSmsapiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsapi'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSmsapiIdKey() {
  return ['api', '/api/transport-smsapi/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSmsapiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsapi'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmscKey(
  options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsc', keyArgs] as const
}

export function useGetApiTransportSmsc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmscKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsc'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmscKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsc'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSmscKey() {
  return ['api', '/api/transport-smsc', 'POST'] as const
}

export function usePostApiTransportSmsc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-smsc']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-smsc']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSmscKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-smsc']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-smsc']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-smsc']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-smsc']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsc'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmscIdKey(
  params: Parameters<(typeof client.api)['transport-smsc']>[0],
) {
  return ['api', '/api/transport-smsc/{id}', params] as const
}

export function useGetApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmscIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsc'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmscIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsc'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSmscIdKey() {
  return ['api', '/api/transport-smsc/{id}', 'PUT'] as const
}

export function usePutApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSmscIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsc'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSmscIdKey() {
  return ['api', '/api/transport-smsc/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSmscIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsc'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsmodeKey(
  options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsmode', keyArgs] as const
}

export function useGetApiTransportSmsmode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsmodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsmode'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsmode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsmodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsmode'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSmsmodeKey() {
  return ['api', '/api/transport-smsmode', 'POST'] as const
}

export function usePostApiTransportSmsmode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-smsmode']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-smsmode']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSmsmodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-smsmode']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-smsmode']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-smsmode']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-smsmode']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsmode'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSmsmodeIdKey(
  params: Parameters<(typeof client.api)['transport-smsmode']>[0],
) {
  return ['api', '/api/transport-smsmode/{id}', params] as const
}

export function useGetApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsmodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsmode'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSmsmodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-smsmode'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSmsmodeIdKey() {
  return ['api', '/api/transport-smsmode/{id}', 'PUT'] as const
}

export function usePutApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSmsmodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsmode'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSmsmodeIdKey() {
  return ['api', '/api/transport-smsmode/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSmsmodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-smsmode'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSpotHitKey(
  options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-spot-hit', keyArgs] as const
}

export function useGetApiTransportSpotHit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSpotHitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-spot-hit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSpotHit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSpotHitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-spot-hit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportSpotHitKey() {
  return ['api', '/api/transport-spot-hit', 'POST'] as const
}

export function usePostApiTransportSpotHit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-spot-hit']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-spot-hit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportSpotHitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-spot-hit']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-spot-hit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-spot-hit']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-spot-hit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-spot-hit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportSpotHitIdKey(
  params: Parameters<(typeof client.api)['transport-spot-hit']>[0],
) {
  return ['api', '/api/transport-spot-hit/{id}', params] as const
}

export function useGetApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSpotHitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-spot-hit'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportSpotHitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-spot-hit'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportSpotHitIdKey() {
  return ['api', '/api/transport-spot-hit/{id}', 'PUT'] as const
}

export function usePutApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportSpotHitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-spot-hit'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportSpotHitIdKey() {
  return ['api', '/api/transport-spot-hit/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportSpotHitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-spot-hit'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTelegramKey(
  options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-telegram', keyArgs] as const
}

export function useGetApiTransportTelegram<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelegramKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telegram'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTelegram<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelegramKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telegram'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportTelegramKey() {
  return ['api', '/api/transport-telegram', 'POST'] as const
}

export function usePostApiTransportTelegram<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-telegram']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-telegram']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportTelegramKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-telegram']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-telegram']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-telegram']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-telegram']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-telegram'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTelegramIdKey(
  params: Parameters<(typeof client.api)['transport-telegram']>[0],
) {
  return ['api', '/api/transport-telegram/{id}', params] as const
}

export function useGetApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelegramIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telegram'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelegramIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telegram'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportTelegramIdKey() {
  return ['api', '/api/transport-telegram/{id}', 'PUT'] as const
}

export function usePutApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportTelegramIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-telegram'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportTelegramIdKey() {
  return ['api', '/api/transport-telegram/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportTelegramIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-telegram'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTelnyxKey(
  options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-telnyx', keyArgs] as const
}

export function useGetApiTransportTelnyx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelnyxKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telnyx'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTelnyx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelnyxKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telnyx'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportTelnyxKey() {
  return ['api', '/api/transport-telnyx', 'POST'] as const
}

export function usePostApiTransportTelnyx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-telnyx']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-telnyx']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportTelnyxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-telnyx']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-telnyx']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-telnyx']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-telnyx']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-telnyx'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTelnyxIdKey(
  params: Parameters<(typeof client.api)['transport-telnyx']>[0],
) {
  return ['api', '/api/transport-telnyx/{id}', params] as const
}

export function useGetApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelnyxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telnyx'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTelnyxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-telnyx'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportTelnyxIdKey() {
  return ['api', '/api/transport-telnyx/{id}', 'PUT'] as const
}

export function usePutApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportTelnyxIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-telnyx'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportTelnyxIdKey() {
  return ['api', '/api/transport-telnyx/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportTelnyxIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-telnyx'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTermiiKey(
  options?: Parameters<(typeof client.api)['transport-termii']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-termii', keyArgs] as const
}

export function useGetApiTransportTermii<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-termii']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTermiiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-termii'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTermii<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-termii']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTermiiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-termii'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportTermiiKey() {
  return ['api', '/api/transport-termii', 'POST'] as const
}

export function usePostApiTransportTermii<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-termii']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-termii']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportTermiiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-termii']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-termii']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-termii']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-termii']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-termii'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTermiiIdKey(
  params: Parameters<(typeof client.api)['transport-termii']>[0],
) {
  return ['api', '/api/transport-termii/{id}', params] as const
}

export function useGetApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-termii']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTermiiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-termii'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-termii']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTermiiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-termii'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportTermiiIdKey() {
  return ['api', '/api/transport-termii/{id}', 'PUT'] as const
}

export function usePutApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-termii']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportTermiiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-termii'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportTermiiIdKey() {
  return ['api', '/api/transport-termii/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-termii']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportTermiiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-termii'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTrelloKey(
  options?: Parameters<(typeof client.api)['transport-trello']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-trello', keyArgs] as const
}

export function useGetApiTransportTrello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-trello']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTrelloKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-trello'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTrello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-trello']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTrelloKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-trello'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportTrelloKey() {
  return ['api', '/api/transport-trello', 'POST'] as const
}

export function usePostApiTransportTrello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-trello']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-trello']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportTrelloKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-trello']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-trello']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-trello']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-trello']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-trello'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTrelloIdKey(
  params: Parameters<(typeof client.api)['transport-trello']>[0],
) {
  return ['api', '/api/transport-trello/{id}', params] as const
}

export function useGetApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-trello']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTrelloIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-trello'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-trello']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTrelloIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-trello'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportTrelloIdKey() {
  return ['api', '/api/transport-trello/{id}', 'PUT'] as const
}

export function usePutApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-trello']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportTrelloIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-trello'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportTrelloIdKey() {
  return ['api', '/api/transport-trello/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-trello']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportTrelloIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-trello'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTurboSmsKey(
  options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-turbo-sms', keyArgs] as const
}

export function useGetApiTransportTurboSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTurboSmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-turbo-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTurboSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTurboSmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-turbo-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportTurboSmsKey() {
  return ['api', '/api/transport-turbo-sms', 'POST'] as const
}

export function usePostApiTransportTurboSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportTurboSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-turbo-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTurboSmsIdKey(
  params: Parameters<(typeof client.api)['transport-turbo-sms']>[0],
) {
  return ['api', '/api/transport-turbo-sms/{id}', params] as const
}

export function useGetApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTurboSmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-turbo-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTurboSmsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-turbo-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportTurboSmsIdKey() {
  return ['api', '/api/transport-turbo-sms/{id}', 'PUT'] as const
}

export function usePutApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportTurboSmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-turbo-sms'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportTurboSmsIdKey() {
  return ['api', '/api/transport-turbo-sms/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportTurboSmsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-turbo-sms'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTwilioKey(
  options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-twilio', keyArgs] as const
}

export function useGetApiTransportTwilio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwilioKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twilio'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTwilio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwilioKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twilio'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportTwilioKey() {
  return ['api', '/api/transport-twilio', 'POST'] as const
}

export function usePostApiTransportTwilio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-twilio']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-twilio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportTwilioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-twilio']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-twilio']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-twilio']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-twilio']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-twilio'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTwilioIdKey(
  params: Parameters<(typeof client.api)['transport-twilio']>[0],
) {
  return ['api', '/api/transport-twilio/{id}', params] as const
}

export function useGetApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwilioIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twilio'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwilioIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twilio'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportTwilioIdKey() {
  return ['api', '/api/transport-twilio/{id}', 'PUT'] as const
}

export function usePutApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportTwilioIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-twilio'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportTwilioIdKey() {
  return ['api', '/api/transport-twilio/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportTwilioIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-twilio'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTwitterKey(
  options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-twitter', keyArgs] as const
}

export function useGetApiTransportTwitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwitterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twitter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTwitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwitterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twitter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportTwitterKey() {
  return ['api', '/api/transport-twitter', 'POST'] as const
}

export function usePostApiTransportTwitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-twitter']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-twitter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportTwitterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-twitter']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-twitter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-twitter']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-twitter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-twitter'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportTwitterIdKey(
  params: Parameters<(typeof client.api)['transport-twitter']>[0],
) {
  return ['api', '/api/transport-twitter/{id}', params] as const
}

export function useGetApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwitterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twitter'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportTwitterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-twitter'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportTwitterIdKey() {
  return ['api', '/api/transport-twitter/{id}', 'PUT'] as const
}

export function usePutApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportTwitterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-twitter'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportTwitterIdKey() {
  return ['api', '/api/transport-twitter/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportTwitterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-twitter'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportVonageKey(
  options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-vonage', keyArgs] as const
}

export function useGetApiTransportVonage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportVonageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-vonage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportVonage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportVonageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-vonage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportVonageKey() {
  return ['api', '/api/transport-vonage', 'POST'] as const
}

export function usePostApiTransportVonage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-vonage']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-vonage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportVonageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-vonage']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-vonage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-vonage']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-vonage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-vonage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportVonageIdKey(
  params: Parameters<(typeof client.api)['transport-vonage']>[0],
) {
  return ['api', '/api/transport-vonage/{id}', params] as const
}

export function useGetApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportVonageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-vonage'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportVonageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-vonage'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportVonageIdKey() {
  return ['api', '/api/transport-vonage/{id}', 'PUT'] as const
}

export function usePutApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportVonageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-vonage'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportVonageIdKey() {
  return ['api', '/api/transport-vonage/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportVonageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-vonage'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportWebhookKey(
  options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-webhook', keyArgs] as const
}

export function useGetApiTransportWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportWebhookKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-webhook'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportWebhookKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-webhook'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportWebhookKey() {
  return ['api', '/api/transport-webhook', 'POST'] as const
}

export function usePostApiTransportWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-webhook']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-webhook']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-webhook']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-webhook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-webhook']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-webhook']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-webhook'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportWebhookIdKey(
  params: Parameters<(typeof client.api)['transport-webhook']>[0],
) {
  return ['api', '/api/transport-webhook/{id}', params] as const
}

export function useGetApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-webhook'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-webhook'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportWebhookIdKey() {
  return ['api', '/api/transport-webhook/{id}', 'PUT'] as const
}

export function usePutApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-webhook'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportWebhookIdKey() {
  return ['api', '/api/transport-webhook/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-webhook'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportYunpianKey(
  options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-yunpian', keyArgs] as const
}

export function useGetApiTransportYunpian<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportYunpianKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-yunpian'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportYunpian<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportYunpianKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-yunpian'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportYunpianKey() {
  return ['api', '/api/transport-yunpian', 'POST'] as const
}

export function usePostApiTransportYunpian<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-yunpian']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-yunpian']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportYunpianKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-yunpian']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-yunpian']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-yunpian']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-yunpian']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-yunpian'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportYunpianIdKey(
  params: Parameters<(typeof client.api)['transport-yunpian']>[0],
) {
  return ['api', '/api/transport-yunpian/{id}', params] as const
}

export function useGetApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportYunpianIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-yunpian'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportYunpianIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-yunpian'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportYunpianIdKey() {
  return ['api', '/api/transport-yunpian/{id}', 'PUT'] as const
}

export function usePutApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportYunpianIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-yunpian'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportYunpianIdKey() {
  return ['api', '/api/transport-yunpian/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportYunpianIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-yunpian'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportZendeskKey(
  options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-zendesk', keyArgs] as const
}

export function useGetApiTransportZendesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZendeskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zendesk'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportZendesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZendeskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zendesk'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportZendeskKey() {
  return ['api', '/api/transport-zendesk', 'POST'] as const
}

export function usePostApiTransportZendesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-zendesk']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-zendesk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportZendeskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-zendesk']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-zendesk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-zendesk']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-zendesk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-zendesk'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportZendeskIdKey(
  params: Parameters<(typeof client.api)['transport-zendesk']>[0],
) {
  return ['api', '/api/transport-zendesk/{id}', params] as const
}

export function useGetApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZendeskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zendesk'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZendeskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zendesk'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportZendeskIdKey() {
  return ['api', '/api/transport-zendesk/{id}', 'PUT'] as const
}

export function usePutApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportZendeskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-zendesk'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportZendeskIdKey() {
  return ['api', '/api/transport-zendesk/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportZendeskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-zendesk'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportZulipKey(
  options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-zulip', keyArgs] as const
}

export function useGetApiTransportZulip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZulipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zulip'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportZulip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZulipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zulip'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransportZulipKey() {
  return ['api', '/api/transport-zulip', 'POST'] as const
}

export function usePostApiTransportZulip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['transport-zulip']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-zulip']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransportZulipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['transport-zulip']['post']>[0]
        options?: Parameters<(typeof client.api)['transport-zulip']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['transport-zulip']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-zulip']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-zulip'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransportZulipIdKey(
  params: Parameters<(typeof client.api)['transport-zulip']>[0],
) {
  return ['api', '/api/transport-zulip/{id}', params] as const
}

export function useGetApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZulipIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zulip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransportZulipIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['transport-zulip'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiTransportZulipIdKey() {
  return ['api', '/api/transport-zulip/{id}', 'PUT'] as const
}

export function usePutApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTransportZulipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-zulip'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiTransportZulipIdKey() {
  return ['api', '/api/transport-zulip/{id}', 'DELETE'] as const
}

export function useDeleteApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransportZulipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['transport-zulip'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiUserAccountKey(
  options?: Parameters<(typeof client.api)['user-account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-account', keyArgs] as const
}

export function useGetApiUserAccount<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-account']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-account'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserAccount<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-account']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-account'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiUserAccountLevelCodeKey(
  options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-account-level-code', keyArgs] as const
}

export function useGetApiUserAccountLevelCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountLevelCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-account-level-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserAccountLevelCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountLevelCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-account-level-code'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiUserAccountLevelCodeIdKey(
  params: Parameters<(typeof client.api)['user-account-level-code']>[0],
) {
  return ['api', '/api/user-account-level-code/{id}', params] as const
}

export function useGetApiUserAccountLevelCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-account-level-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-account-level-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountLevelCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['user-account-level-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserAccountLevelCodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-account-level-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-account-level-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountLevelCodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['user-account-level-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiUserAccountIdKey(
  params: Parameters<(typeof client.api)['user-account']>[0],
) {
  return ['api', '/api/user-account/{id}', params] as const
}

export function useGetApiUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-account']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-account'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['user-account']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiUserAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['user-account'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiUserAccountIdKey() {
  return ['api', '/api/user-account/{id}', 'PUT'] as const
}

export function usePutApiUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-account']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['user-account'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
