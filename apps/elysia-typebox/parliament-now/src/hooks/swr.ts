import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiMessageMessageAnnunciatorCurrentKey(
  params: Parameters<typeof client.api.Message.message>[0],
) {
  return ['api', '/api/Message/message/{annunciator}/current', params] as const
}

export function useGetApiMessageMessageAnnunciatorCurrent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Message.message>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.Message.message>['current']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessageMessageAnnunciatorCurrentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.Message.message(params).current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMessageMessageAnnunciatorCurrent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Message.message>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.Message.message>['current']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessageMessageAnnunciatorCurrentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.Message.message(params).current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMessageMessageAnnunciatorDateKey(
  params: Parameters<typeof client.api.Message.message>[0],
  params2: Parameters<ReturnType<typeof client.api.Message.message>>[0],
) {
  return ['api', '/api/Message/message/{annunciator}/{date}', params, params2] as const
}

export function useGetApiMessageMessageAnnunciatorDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Message.message>[0],
  params2: Parameters<ReturnType<typeof client.api.Message.message>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessageMessageAnnunciatorDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.Message.message(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMessageMessageAnnunciatorDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Message.message>[0],
  params2: Parameters<ReturnType<typeof client.api.Message.message>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMessageMessageAnnunciatorDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.Message.message(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
