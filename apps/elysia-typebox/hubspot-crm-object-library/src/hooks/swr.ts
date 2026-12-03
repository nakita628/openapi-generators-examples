import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmObjectLibrary202609EnablementKey() {
  return ['crm', '/crm/object-library/2026-09/enablement'] as const
}

export function useGetCrmObjectLibrary202609Enablement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectLibrary202609EnablementKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm['object-library']['2026-09'].enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjectLibrary202609Enablement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectLibrary202609EnablementKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm['object-library']['2026-09'].enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmObjectLibrary202609EnablementObjectTypeIdKey(
  params: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0],
) {
  return ['crm', '/crm/object-library/2026-09/enablement/{objectTypeId}', params] as const
}

export function useGetCrmObjectLibrary202609EnablementObjectTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectLibrary202609EnablementObjectTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['object-library']['2026-09']
          .enablement(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjectLibrary202609EnablementObjectTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectLibrary202609EnablementObjectTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['object-library']['2026-09']
          .enablement(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
