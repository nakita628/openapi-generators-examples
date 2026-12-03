import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getBusinessUnitsKey() {
  return ['business-units'] as const
}

export function getGetBusinessUnitsPublic202609BusinessUnitsUserUserIdKey(
  params: Parameters<
    (typeof client)['business-units']['public']['2026-09']['business-units']['user']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['business-units']['public']['2026-09']['business-units']['user']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'business-units',
    '/business-units/public/2026-09/business-units/user/{userId}',
    params,
    keyArgs,
  ] as const
}

export function useGetBusinessUnitsPublic202609BusinessUnitsUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['business-units']['public']['2026-09']['business-units']['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client)['business-units']['public']['2026-09']['business-units']['user']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['business-units']['public']['2026-09']['business-units']['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['business-units']['public']['2026-09']['business-units']['user']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessUnitsPublic202609BusinessUnitsUserUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['business-units']['public']['2026-09']['business-units']['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-units'].public['2026-09']['business-units']
          .user(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessUnitsPublic202609BusinessUnitsUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['business-units']['public']['2026-09']['business-units']['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client)['business-units']['public']['2026-09']['business-units']['user']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['business-units']['public']['2026-09']['business-units']['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['business-units']['public']['2026-09']['business-units']['user']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessUnitsPublic202609BusinessUnitsUserUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['business-units']['public']['2026-09']['business-units']['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-units'].public['2026-09']['business-units']
          .user(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
