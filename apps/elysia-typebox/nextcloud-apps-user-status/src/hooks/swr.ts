import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPutOcsV2PhpAppsUserStatusApiV1HeartbeatKey() {
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/heartbeat', 'PUT'] as const
}

export function usePutOcsV2PhpAppsUserStatusApiV1Heartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsUserStatusApiV1HeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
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
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['heartbeat']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_status.api.v1.heartbeat.put(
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

export function getGetOcsV2PhpAppsUserStatusApiV1PredefinedStatusesKey() {
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/predefined_statuses'] as const
}

export function useGetOcsV2PhpAppsUserStatusApiV1PredefinedStatuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1PredefinedStatusesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.user_status.api.v1.predefined_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsUserStatusApiV1PredefinedStatuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1PredefinedStatusesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['predefined_statuses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.user_status.api.v1.predefined_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsUserStatusApiV1StatusesKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/statuses', keyArgs] as const
}

export function useGetOcsV2PhpAppsUserStatusApiV1Statuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1StatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.user_status.api.v1.statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsUserStatusApiV1Statuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1StatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.user_status.api.v1.statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsUserStatusApiV1StatusesUserIdKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/statuses/{userId}', params] as const
}

export function useGetOcsV2PhpAppsUserStatusApiV1StatusesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1StatusesUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.user_status.api.v1
          .statuses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsUserStatusApiV1StatusesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1StatusesUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['statuses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.user_status.api.v1
          .statuses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsUserStatusApiV1UserStatusKey() {
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/user_status'] as const
}

export function useGetOcsV2PhpAppsUserStatusApiV1UserStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1UserStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.user_status.api.v1.user_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsUserStatusApiV1UserStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsUserStatusApiV1UserStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.user_status.api.v1.user_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsUserStatusApiV1UserStatusStatusKey() {
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/user_status/status', 'PUT'] as const
}

export function usePutOcsV2PhpAppsUserStatusApiV1UserStatusStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsUserStatusApiV1UserStatusStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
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
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.user_status.api.v1.user_status.status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefinedKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message/predefined',
    'PUT',
  ] as const
}

export function usePutOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefined<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefinedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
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
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['predefined']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.user_status.api.v1.user_status.message.predefined.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustomKey() {
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/user_status/message/custom', 'PUT'] as const
}

export function usePutOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustom<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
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
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['custom']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.user_status.api.v1.user_status.message.custom.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsUserStatusApiV1UserStatusMessageKey() {
  return ['ocs', '/ocs/v2.php/apps/user_status/api/v1/user_status/message', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsUserStatusApiV1UserStatusMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsUserStatusApiV1UserStatusMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['message']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.user_status.api.v1.user_status.message.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageIdKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/user_status/api/v1/user_status/revert/{messageId}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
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
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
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
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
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
                (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['user_status']['api']['v1']['user_status']['revert']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.user_status.api.v1.user_status
          .revert(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
