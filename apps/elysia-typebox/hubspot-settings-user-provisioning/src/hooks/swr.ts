import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSettingsKey() {
  return ['settings'] as const
}

export function getGetSettingsUsers202609Key(
  options?: Parameters<(typeof client.settings.users)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/users/2026-09', keyArgs] as const
}

export function useGetSettingsUsers202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsUsers202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSettingsUsers202609Key() {
  return ['settings', '/settings/users/2026-09', 'POST'] as const
}

export function usePostSettingsUsers202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.settings.users)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.settings.users)['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsUsers202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.settings.users)['2026-09']['post']>[0]
        options?: Parameters<(typeof client.settings.users)['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.settings.users)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.settings.users)['2026-09']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.users['2026-09'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsUsers202609RolesKey() {
  return ['settings', '/settings/users/2026-09/roles'] as const
}

export function useGetSettingsUsers202609Roles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609RolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsUsers202609Roles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609RolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsUsers202609SeatsKey() {
  return ['settings', '/settings/users/2026-09/seats'] as const
}

export function useGetSettingsUsers202609Seats<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['seats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609SeatsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].seats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsUsers202609Seats<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['seats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609SeatsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].seats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsUsers202609TeamsKey() {
  return ['settings', '/settings/users/2026-09/teams'] as const
}

export function useGetSettingsUsers202609Teams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['teams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609TeamsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsUsers202609Teams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.users)['2026-09']['teams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609TeamsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'].teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsUsers202609UserIdKey(
  params: Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/users/2026-09/{userId}', params, keyArgs] as const
}

export function useGetSettingsUsers202609UserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609UserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsUsers202609UserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsUsers202609UserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.users['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsUsers202609UserIdKey() {
  return ['settings', '/settings/users/2026-09/{userId}', 'PUT'] as const
}

export function usePutSettingsUsers202609UserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsUsers202609UserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.users['2026-09'](params).put(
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

export function getDeleteSettingsUsers202609UserIdKey() {
  return ['settings', '/settings/users/2026-09/{userId}', 'DELETE'] as const
}

export function useDeleteSettingsUsers202609UserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSettingsUsers202609UserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.users['2026-09'](params).delete(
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
