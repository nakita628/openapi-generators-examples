import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getJsonKey() {
  return ['json'] as const
}

export function getGetJsonEmailYOURAPIKEYHEREUSEREMAILHEREKey(
  params: Parameters<typeof client.json.email>[0],
  params2: Parameters<ReturnType<typeof client.json.email>>[0],
) {
  return ['json', '/json/email/{YOUR_API_KEY_HERE}/{USER_EMAIL_HERE}', params, params2] as const
}

export function useGetJsonEmailYOURAPIKEYHEREUSEREMAILHERE<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.email>[0],
  params2: Parameters<ReturnType<typeof client.json.email>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.json.email>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJsonEmailYOURAPIKEYHEREUSEREMAILHEREKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.json.email(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJsonEmailYOURAPIKEYHEREUSEREMAILHERE<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.email>[0],
  params2: Parameters<ReturnType<typeof client.json.email>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.json.email>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJsonEmailYOURAPIKEYHEREUSEREMAILHEREKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.json.email(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJsonPhoneYOURAPIKEYHEREUSERPHONEHEREKey(
  params: Parameters<typeof client.json.phone>[0],
  params2: Parameters<ReturnType<typeof client.json.phone>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'json',
    '/json/phone/{YOUR_API_KEY_HERE}/{USER_PHONE_HERE}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetJsonPhoneYOURAPIKEYHEREUSERPHONEHERE<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.phone>[0],
  params2: Parameters<ReturnType<typeof client.json.phone>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJsonPhoneYOURAPIKEYHEREUSERPHONEHEREKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.json.phone(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJsonPhoneYOURAPIKEYHEREUSERPHONEHERE<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.phone>[0],
  params2: Parameters<ReturnType<typeof client.json.phone>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJsonPhoneYOURAPIKEYHEREUSERPHONEHEREKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.json.phone(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJsonUrlYOURAPIKEYHEREURLHEREKey(
  params: Parameters<typeof client.json.url>[0],
  params2: Parameters<ReturnType<typeof client.json.url>>[0],
) {
  return ['json', '/json/url/{YOUR_API_KEY_HERE}/{URL_HERE}', params, params2] as const
}

export function useGetJsonUrlYOURAPIKEYHEREURLHERE<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.url>[0],
  params2: Parameters<ReturnType<typeof client.json.url>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.json.url>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJsonUrlYOURAPIKEYHEREURLHEREKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.json.url(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJsonUrlYOURAPIKEYHEREURLHERE<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.url>[0],
  params2: Parameters<ReturnType<typeof client.json.url>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.json.url>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJsonUrlYOURAPIKEYHEREURLHEREKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.json.url(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
