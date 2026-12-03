import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmExtensionsVideoconferencing202609SettingsAppIdKey(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
) {
  return ['crm', '/crm/extensions/videoconferencing/2026-09/settings/{appId}', params] as const
}

export function useGetCrmExtensionsVideoconferencing202609SettingsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsVideoconferencing202609SettingsAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions.videoconferencing['2026-09']
          .settings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsVideoconferencing202609SettingsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsVideoconferencing202609SettingsAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions.videoconferencing['2026-09']
          .settings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmExtensionsVideoconferencing202609SettingsAppIdKey() {
  return ['crm', '/crm/extensions/videoconferencing/2026-09/settings/{appId}', 'PUT'] as const
}

export function usePutCrmExtensionsVideoconferencing202609SettingsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmExtensionsVideoconferencing202609SettingsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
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
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.videoconferencing['2026-09']
          .settings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmExtensionsVideoconferencing202609SettingsAppIdKey() {
  return ['crm', '/crm/extensions/videoconferencing/2026-09/settings/{appId}', 'DELETE'] as const
}

export function useDeleteCrmExtensionsVideoconferencing202609SettingsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmExtensionsVideoconferencing202609SettingsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
          >['delete']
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
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.videoconferencing['2026-09']
          .settings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
