import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSettingsKey() {
  return ['settings'] as const
}

export function getGetSettingsTeams202609Key(
  options?: Parameters<(typeof client.settings.teams)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/teams/2026-09', keyArgs] as const
}

export function useGetSettingsTeams202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.teams)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsTeams202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.teams['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsTeams202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.teams)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsTeams202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.teams['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSettingsTeams202609Key() {
  return ['settings', '/settings/teams/2026-09', 'POST'] as const
}

export function usePostSettingsTeams202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.settings.teams)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.settings.teams)['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsTeams202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.settings.teams)['2026-09']['post']>[0]
        options?: Parameters<(typeof client.settings.teams)['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.settings.teams)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.settings.teams)['2026-09']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.teams['2026-09'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsTeams202609TeamIdKey(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
) {
  return ['settings', '/settings/teams/2026-09/{teamId}', params] as const
}

export function useGetSettingsTeams202609TeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsTeams202609TeamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.teams['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsTeams202609TeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsTeams202609TeamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.teams['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSettingsTeams202609TeamIdKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}', 'DELETE'] as const
}

export function useDeleteSettingsTeams202609TeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSettingsTeams202609TeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.teams['2026-09'](params).delete(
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

export function getPatchSettingsTeams202609TeamIdKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}', 'PATCH'] as const
}

export function usePatchSettingsTeams202609TeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSettingsTeams202609TeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.teams['2026-09'](params).patch(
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

export function getGetSettingsTeams202609TeamIdMembersKey(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/teams/2026-09/{teamId}/members', params, keyArgs] as const
}

export function useGetSettingsTeams202609TeamIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsTeams202609TeamIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.teams['2026-09'](params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsTeams202609TeamIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsTeams202609TeamIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.teams['2026-09'](params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSettingsTeams202609TeamIdMembersKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}/members', 'POST'] as const
}

export function usePostSettingsTeams202609TeamIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsTeams202609TeamIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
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
              ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.teams['2026-09'](params).members.post(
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

export function getPostSettingsTeams202609TeamIdMembersBatchKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}/members/batch', 'POST'] as const
}

export function usePostSettingsTeams202609TeamIdMembersBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsTeams202609TeamIdMembersBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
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
              ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.teams['2026-09'](params).members.batch.post(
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

export function getDeleteSettingsTeams202609TeamIdMembersUserIdKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}/members/{userId}', 'DELETE'] as const
}

export function useDeleteSettingsTeams202609TeamIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSettingsTeams202609TeamIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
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
              ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.teams['2026-09'](params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
