import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getHealthcheckKey() {
  return ['healthcheck'] as const
}

export function getRepositoriesKey() {
  return ['repositories'] as const
}

export function getSetupCommPrefsKey() {
  return ['setup_comm_prefs'] as const
}

export function getSetupLakefsKey() {
  return ['setup_lakefs'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getStsKey() {
  return ['sts'] as const
}

export function getUsageReportKey() {
  return ['usage-report'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostSetupCommPrefsKey() {
  return ['setup_comm_prefs', '/setup_comm_prefs', 'POST'] as const
}

export function usePostSetupCommPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_comm_prefs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup_comm_prefs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup_comm_prefs.post>[0]
      options?: Parameters<typeof client.setup_comm_prefs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupCommPrefsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup_comm_prefs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup_comm_prefs.post>[0]
        options?: Parameters<typeof client.setup_comm_prefs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup_comm_prefs.post>[0]
            options?: Parameters<typeof client.setup_comm_prefs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup_comm_prefs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupLakefsKey() {
  return ['setup_lakefs', '/setup_lakefs'] as const
}

export function useGetSetupLakefs<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup_lakefs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSetupLakefsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup_lakefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupLakefs<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup_lakefs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSetupLakefsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup_lakefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupLakefsKey() {
  return ['setup_lakefs', '/setup_lakefs', 'POST'] as const
}

export function usePostSetupLakefs<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup_lakefs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup_lakefs.post>[0]
      options?: Parameters<typeof client.setup_lakefs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupLakefsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup_lakefs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup_lakefs.post>[0]
        options?: Parameters<typeof client.setup_lakefs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup_lakefs.post>[0]
            options?: Parameters<typeof client.setup_lakefs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup_lakefs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserKey() {
  return ['user', '/user'] as const
}

export function useGetUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthLoginKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.login.post>[0]
        options?: Parameters<typeof client.auth.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthExternalPrincipalLoginKey() {
  return ['auth', '/auth/external/principal/login', 'POST'] as const
}

export function usePostAuthExternalPrincipalLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.external.principal.login.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.external.principal.login.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.external.principal.login.post>[0]
      options?: Parameters<typeof client.auth.external.principal.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthExternalPrincipalLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.auth.external.principal.login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.external.principal.login.post>[0]
        options?: Parameters<typeof client.auth.external.principal.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.external.principal.login.post>[0]
            options?: Parameters<typeof client.auth.external.principal.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.external.principal.login.post(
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

export function getPostStsLoginKey() {
  return ['sts', '/sts/login', 'POST'] as const
}

export function usePostStsLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.sts.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sts.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sts.login.post>[0]
      options?: Parameters<typeof client.sts.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStsLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sts.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sts.login.post>[0]
        options?: Parameters<typeof client.sts.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sts.login.post>[0]
            options?: Parameters<typeof client.sts.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sts.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersKey(options?: Parameters<typeof client.auth.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users', keyArgs] as const
}

export function useGetAuthUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthUsersKey() {
  return ['auth', '/auth/users', 'POST'] as const
}

export function usePostAuthUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.users.post>[0]
      options?: Parameters<typeof client.auth.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.users.post>[0]
        options?: Parameters<typeof client.auth.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.users.post>[0]
            options?: Parameters<typeof client.auth.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdKey(params: Parameters<typeof client.auth.users>[0]) {
  return ['auth', '/auth/users/{userId}', params] as const
}

export function useGetAuthUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdKey() {
  return ['auth', '/auth/users/{userId}', 'DELETE'] as const
}

export function useDeleteAuthUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthGroupsKey(options?: Parameters<typeof client.auth.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups', keyArgs] as const
}

export function useGetAuthGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthGroupsKey() {
  return ['auth', '/auth/groups', 'POST'] as const
}

export function usePostAuthGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.groups.post>[0]
      options?: Parameters<typeof client.auth.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.groups.post>[0]
        options?: Parameters<typeof client.auth.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.groups.post>[0]
            options?: Parameters<typeof client.auth.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthGroupsGroupIdKey(params: Parameters<typeof client.auth.groups>[0]) {
  return ['auth', '/auth/groups/{groupId}', params] as const
}

export function useGetAuthGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthGroupsGroupIdKey() {
  return ['auth', '/auth/groups/{groupId}', 'DELETE'] as const
}

export function useDeleteAuthGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthPoliciesKey(options?: Parameters<typeof client.auth.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/policies', keyArgs] as const
}

export function useGetAuthPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthPoliciesKey() {
  return ['auth', '/auth/policies', 'POST'] as const
}

export function usePostAuthPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.policies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.policies.post>[0]
      options?: Parameters<typeof client.auth.policies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.policies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.policies.post>[0]
        options?: Parameters<typeof client.auth.policies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.policies.post>[0]
            options?: Parameters<typeof client.auth.policies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.policies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthPoliciesPolicyIdKey(params: Parameters<typeof client.auth.policies>[0]) {
  return ['auth', '/auth/policies/{policyId}', params] as const
}

export function useGetAuthPoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthPoliciesPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthPoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthPoliciesPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuthPoliciesPolicyIdKey() {
  return ['auth', '/auth/policies/{policyId}', 'PUT'] as const
}

export function usePutAuthPoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.auth.policies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.auth.policies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.auth.policies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.policies(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthPoliciesPolicyIdKey() {
  return ['auth', '/auth/policies/{policyId}', 'DELETE'] as const
}

export function useDeleteAuthPoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.policies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthGroupsGroupIdMembersKey(
  params: Parameters<typeof client.auth.groups>[0],
  options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups/{groupId}/members', params, keyArgs] as const
}

export function useGetAuthGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuthGroupsGroupIdMembersUserIdKey() {
  return ['auth', '/auth/groups/{groupId}/members/{userId}', 'PUT'] as const
}

export function usePutAuthGroupsGroupIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthGroupsGroupIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>[1]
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
              ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .groups(params)
          .members(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthGroupsGroupIdMembersUserIdKey() {
  return ['auth', '/auth/groups/{groupId}/members/{userId}', 'DELETE'] as const
}

export function useDeleteAuthGroupsGroupIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthGroupsGroupIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .groups(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdCredentialsKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/credentials', params, keyArgs] as const
}

export function useGetAuthUsersUserIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthUsersUserIdCredentialsKey() {
  return ['auth', '/auth/users/{userId}/credentials', 'POST'] as const
}

export function usePostAuthUsersUserIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthUsersUserIdCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .users(params)
          .credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdCredentialsAccessKeyIdKey(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
) {
  return ['auth', '/auth/users/{userId}/credentials/{accessKeyId}', params, params2] as const
}

export function useGetAuthUsersUserIdCredentialsAccessKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdCredentialsAccessKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth
          .users(params)
          .credentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdCredentialsAccessKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdCredentialsAccessKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth
          .users(params)
          .credentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdCredentialsAccessKeyIdKey() {
  return ['auth', '/auth/users/{userId}/credentials/{accessKeyId}', 'DELETE'] as const
}

export function useDeleteAuthUsersUserIdCredentialsAccessKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdCredentialsAccessKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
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
              ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .users(params)
          .credentials(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdGroupsKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/groups', params, keyArgs] as const
}

export function useGetAuthUsersUserIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthUsersUserIdPoliciesKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/policies', params, keyArgs] as const
}

export function useGetAuthUsersUserIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.users(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuthUsersUserIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/users/{userId}/policies/{policyId}', 'PUT'] as const
}

export function usePutAuthUsersUserIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthUsersUserIdPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>[1]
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
              ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .users(params)
          .policies(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/users/{userId}/policies/{policyId}', 'DELETE'] as const
}

export function useDeleteAuthUsersUserIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']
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
              ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .users(params)
          .policies(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthUsersUserIdExternalPrincipalsKey() {
  return ['auth', '/auth/users/{userId}/external/principals', 'POST'] as const
}

export function usePostAuthUsersUserIdExternalPrincipals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.users>['external']['principals']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.auth.users>['external']['principals']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthUsersUserIdExternalPrincipalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.users>['external']['principals']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.auth.users>['external']['principals']['post']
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
              ReturnType<typeof client.auth.users>['external']['principals']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.auth.users>['external']['principals']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .users(params)
          .external.principals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdExternalPrincipalsKey() {
  return ['auth', '/auth/users/{userId}/external/principals', 'DELETE'] as const
}

export function useDeleteAuthUsersUserIdExternalPrincipals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.auth.users>['external']['principals']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.auth.users>['external']['principals']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdExternalPrincipalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.auth.users>['external']['principals']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.auth.users>['external']['principals']['delete']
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
              ReturnType<typeof client.auth.users>['external']['principals']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.auth.users>['external']['principals']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .users(params)
          .external.principals.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdExternalPrincipalsLsKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<
    ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/external/principals/ls', params, keyArgs] as const
}

export function useGetAuthUsersUserIdExternalPrincipalsLs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdExternalPrincipalsLsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth
          .users(params)
          .external.principals.ls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdExternalPrincipalsLs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthUsersUserIdExternalPrincipalsLsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth
          .users(params)
          .external.principals.ls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthExternalPrincipalsKey() {
  return ['auth', '/auth/external/principals'] as const
}

export function useGetAuthExternalPrincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.external.principals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.external.principals.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.external.principals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthExternalPrincipalsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.auth.external.principals.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.external.principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthExternalPrincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.external.principals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.external.principals.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.external.principals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthExternalPrincipalsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.auth.external.principals.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.external.principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthGroupsGroupIdPoliciesKey(
  params: Parameters<typeof client.auth.groups>[0],
  options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups/{groupId}/policies', params, keyArgs] as const
}

export function useGetAuthGroupsGroupIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsGroupIdPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroupsGroupIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthGroupsGroupIdPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.groups(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuthGroupsGroupIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/groups/{groupId}/policies/{policyId}', 'PUT'] as const
}

export function usePutAuthGroupsGroupIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthGroupsGroupIdPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']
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
              ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .groups(params)
          .policies(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthGroupsGroupIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/groups/{groupId}/policies/{policyId}', 'DELETE'] as const
}

export function useDeleteAuthGroupsGroupIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthGroupsGroupIdPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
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
              ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .groups(params)
          .policies(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesKey(options?: Parameters<typeof client.repositories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories', keyArgs] as const
}

export function useGetRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.repositories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.repositories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesKey() {
  return ['repositories', '/repositories', 'POST'] as const
}

export function usePostRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.repositories.post>[0]
      options?: Parameters<typeof client.repositories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.repositories.post>[0]
        options?: Parameters<typeof client.repositories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.repositories.post>[0]
            options?: Parameters<typeof client.repositories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.repositories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryKey(params: Parameters<typeof client.repositories>[0]) {
  return ['repositories', '/repositories/{repository}', params] as const
}

export function useGetRepositoriesRepository<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepository<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryKey() {
  return ['repositories', '/repositories/{repository}', 'DELETE'] as const
}

export function useDeleteRepositoriesRepository<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.repositories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.repositories(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/metadata', params] as const
}

export function useGetRepositoriesRepositoryMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryMetadataKey() {
  return ['repositories', '/repositories/{repository}/metadata', 'POST'] as const
}

export function usePostRepositoriesRepositoryMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryMetadataKey() {
  return ['repositories', '/repositories/{repository}/metadata', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .metadata.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositorySettingsGcRulesKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/settings/gc_rules', params] as const
}

export function useGetRepositoriesRepositorySettingsGcRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositorySettingsGcRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .settings.gc_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositorySettingsGcRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositorySettingsGcRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .settings.gc_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositorySettingsGcRulesKey() {
  return ['repositories', '/repositories/{repository}/settings/gc_rules', 'PUT'] as const
}

export function usePutRepositoriesRepositorySettingsGcRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['settings']['gc_rules']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositorySettingsGcRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['settings']['gc_rules']['put']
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
              ReturnType<typeof client.repositories>['settings']['gc_rules']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['settings']['gc_rules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .settings.gc_rules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositorySettingsGcRulesKey() {
  return ['repositories', '/repositories/{repository}/settings/gc_rules', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositorySettingsGcRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositorySettingsGcRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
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
              ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .settings.gc_rules.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositorySettingsBranchProtectionKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/settings/branch_protection', params] as const
}

export function useGetRepositoriesRepositorySettingsBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositorySettingsBranchProtectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .settings.branch_protection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositorySettingsBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositorySettingsBranchProtectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .settings.branch_protection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositorySettingsBranchProtectionKey() {
  return ['repositories', '/repositories/{repository}/settings/branch_protection', 'PUT'] as const
}

export function usePutRepositoriesRepositorySettingsBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositorySettingsBranchProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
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
              ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .settings.branch_protection.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryRefsDumpKey() {
  return ['repositories', '/repositories/{repository}/refs/dump', 'PUT'] as const
}

export function usePutRepositoriesRepositoryRefsDump<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['dump']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['dump']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryRefsDumpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['dump']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .refs.dump.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryRefsRestoreKey() {
  return ['repositories', '/repositories/{repository}/refs/restore', 'PUT'] as const
}

export function usePutRepositoriesRepositoryRefsRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryRefsRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['refs']['restore']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .refs.restore.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryDumpKey(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/dump', params, keyArgs] as const
}

export function useGetRepositoriesRepositoryDump<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryDumpKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).dump.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryDump<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryDumpKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).dump.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryDumpKey() {
  return ['repositories', '/repositories/{repository}/dump', 'POST'] as const
}

export function usePostRepositoriesRepositoryDump<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryDumpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.repositories(params).dump.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRestoreKey(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/restore', params, keyArgs] as const
}

export function useGetRepositoriesRepositoryRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRestoreKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).restore.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRestoreKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).restore.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryRestoreKey() {
  return ['repositories', '/repositories/{repository}/restore', 'POST'] as const
}

export function usePostRepositoriesRepositoryRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryTagsKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/tags', params, keyArgs] as const
}

export function useGetRepositoriesRepositoryTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryTagsKey() {
  return ['repositories', '/repositories/{repository}/tags', 'POST'] as const
}

export function usePostRepositoriesRepositoryTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.repositories(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryTagsTagKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
) {
  return ['repositories', '/repositories/{repository}/tags/{tag}', params, params2] as const
}

export function useGetRepositoriesRepositoryTagsTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryTagsTagKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).tags(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryTagsTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryTagsTagKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).tags(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryTagsTagKey() {
  return ['repositories', '/repositories/{repository}/tags/{tag}', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']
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
              ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/branches', params, keyArgs] as const
}

export function useGetRepositoriesRepositoryBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesKey() {
  return ['repositories', '/repositories/{repository}/branches', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefCommitsKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/commits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetRepositoriesRepositoryRefsRefCommits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefCommitsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .commits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefCommits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefCommitsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .commits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchCommitsKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/commits', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchCommits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchCommitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .commits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryCommitsKey() {
  return ['repositories', '/repositories/{repository}/commits', 'POST'] as const
}

export function usePostRepositoriesRepositoryCommits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['commits']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['commits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryCommitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['commits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .commits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return ['repositories', '/repositories/{repository}/branches/{branch}', params, params2] as const
}

export function useGetRepositoriesRepositoryBranchesBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}', 'PUT'] as const
}

export function usePutRepositoriesRepositoryBranchesBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['put']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchHardResetKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/hard_reset', 'PUT'] as const
}

export function usePutRepositoriesRepositoryBranchesBranchHardReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchHardResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .hard_reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchRevertKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/revert', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchRevertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .revert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchCherryPickKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/cherry-pick',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryBranchesBranchCherryPick<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchCherryPickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          ['cherry-pick'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .merge(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .merge(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey() {
  return [
    'repositories',
    '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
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
                ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .merge(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchDiffKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/diff',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryBranchesBranchDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchDiffKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .diff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchDiffKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .diff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsLeftRefDiffRightRefKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{leftRef}/diff/{rightRef}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetRepositoriesRepositoryRefsLeftRefDiffRightRef<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsLeftRefDiffRightRefKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .diff(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsLeftRefDiffRightRef<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsLeftRefDiffRightRefKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .diff(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryCommitsCommitIdKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['commits']>[0],
) {
  return ['repositories', '/repositories/{repository}/commits/{commitId}', params, params2] as const
}

export function useGetRepositoriesRepositoryCommitsCommitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['commits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryCommitsCommitIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .commits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryCommitsCommitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['commits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryCommitsCommitIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .commits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetRepositoriesRepositoryRefsRefObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadRepositoriesRepositoryRefsRefObjectsKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return ['repositories', '/repositories/{repository}/refs/{ref}/objects', params, params2] as const
}

export function useHeadRepositoriesRepositoryRefsRefObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadRepositoriesRepositoryRefsRefObjectsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadRepositoriesRepositoryRefsRefObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadRepositoriesRepositoryRefsRefObjectsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchStagingPmpuKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryBranchesBranchStagingPmpu<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['pmpu']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchStagingPmpuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['pmpu']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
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
                ReturnType<typeof client.repositories>['branches']
              >['staging']['pmpu']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['staging']['pmpu']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.pmpu.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['put']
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
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.pmpu(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
    'DELETE',
  ] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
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
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.pmpu(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
    >['parts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['put']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
                >['parts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
                >['parts']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.pmpu(params3)
          .parts(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}/copy',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['copy']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
    >['parts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['copy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['copy']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['copy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['copy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['copy']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['copy']['put']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
                >['parts']
              >['copy']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
                >['parts']
              >['copy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.pmpu(params3)
          .parts(params4)
          .copy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchStagingBackingKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/backing',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetRepositoriesRepositoryBranchesBranchStagingBacking<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchStagingBackingKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.backing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchStagingBacking<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchStagingBackingKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.backing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingBackingKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/backing',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingBacking<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['staging']['backing']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['staging']['backing']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchStagingBackingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['staging']['backing']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['staging']['backing']['put']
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
                ReturnType<typeof client.repositories>['branches']
              >['staging']['backing']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['staging']['backing']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .staging.backing.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchImportKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/import',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetRepositoriesRepositoryBranchesBranchImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchImportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchImportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchImportKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/import', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchImportKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/import', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranchImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .import.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchObjectsStageAllowedKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryBranchesBranchObjectsStageAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stage_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['branches']
      >['objects']['stage_allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchObjectsStageAllowedKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stage_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.stage_allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchObjectsStageAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stage_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['branches']
      >['objects']['stage_allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchesBranchObjectsStageAllowedKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stage_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.stage_allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/objects', 'PUT'] as const
}

export function usePutRepositoriesRepositoryBranchesBranchObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/objects', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchObjectsKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/objects', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranchObjects<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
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
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsDeleteKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/delete',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchObjectsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['delete']['post']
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
                ReturnType<typeof client.repositories>['branches']
              >['objects']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsCopyKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/copy',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsCopy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['copy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchObjectsCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['copy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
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
                ReturnType<typeof client.repositories>['branches']
              >['objects']['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['copy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsStatKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/stat',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryRefsRefObjectsStat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsStatKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.stat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjectsStat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsStatKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.stat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/stat/user_metadata',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stat']['user_metadata']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stat']['user_metadata']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['stat']['user_metadata']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['stat']['user_metadata']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stat']['user_metadata']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['stat']['user_metadata']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['stat']['user_metadata']['put']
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
                ReturnType<typeof client.repositories>['branches']
              >['objects']['stat']['user_metadata']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['stat']['user_metadata']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branches(params2)
          .objects.stat.user_metadata.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/underlyingProperties',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['refs']
            >['objects']['underlyingProperties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['refs']
      >['objects']['underlyingProperties']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['refs']
            >['objects']['underlyingProperties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.underlyingProperties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['refs']
            >['objects']['underlyingProperties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['refs']
      >['objects']['underlyingProperties']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>['refs']
            >['objects']['underlyingProperties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.underlyingProperties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsLsKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/ls',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryRefsRefObjectsLs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsLsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.ls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjectsLs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryRefsRefObjectsLsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .objects.ls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryRefsBranchSymlinkKey() {
  return ['repositories', '/repositories/{repository}/refs/{branch}/symlink', 'POST'] as const
}

export function usePostRepositoriesRepositoryRefsBranchSymlink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryRefsBranchSymlinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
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
              ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .refs(params2)
          .symlink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/actions/runs', params, keyArgs] as const
}

export function useGetRepositoriesRepositoryActionsRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).actions.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).actions.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsRunIdKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryActionsRunsRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .actions.runs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRunsRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .actions.runs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsRunIdHooksKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}/hooks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetRepositoriesRepositoryActionsRunsRunIdHooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .actions.runs(params2)
          .hooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRunsRunIdHooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .actions.runs(params2)
          .hooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}/hooks/{hook_run_id}/output',
    params,
    params2,
    params3,
  ] as const
}

export function useGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
            >['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
      >['output']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
            >['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .actions.runs(params2)
          .hooks(params3)
          .output.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
            >['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
      >['output']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
            >['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .actions.runs(params2)
          .hooks(params3)
          .output.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataObjectTypeObjectIdKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/metadata/object/{type}/{object_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetRepositoriesRepositoryMetadataObjectTypeObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataObjectTypeObjectIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .metadata.object(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadataObjectTypeObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataObjectTypeObjectIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .metadata.object(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataMetaRangeMetaRangeKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/metadata/meta_range/{meta_range}',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryMetadataMetaRangeMetaRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataMetaRangeMetaRangeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .metadata.meta_range(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadataMetaRangeMetaRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataMetaRangeMetaRangeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .metadata.meta_range(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataRangeRangeKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/metadata/range/{range}',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryMetadataRangeRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataRangeRangeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .metadata.range(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadataRangeRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryMetadataRangeRangeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .metadata.range(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryGcRulesSetAllowedKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/gc/rules/set_allowed', params] as const
}

export function useGetRepositoriesRepositoryGcRulesSetAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryGcRulesSetAllowedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .gc.rules.set_allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryGcRulesSetAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryGcRulesSetAllowedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .gc.rules.set_allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryGcRulesKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/gc/rules', params] as const
}

export function useGetRepositoriesRepositoryGcRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryGcRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).gc.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryGcRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryGcRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).gc.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcRulesKey() {
  return ['repositories', '/repositories/{repository}/gc/rules', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .gc.rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryGcRulesKey() {
  return ['repositories', '/repositories/{repository}/gc/rules', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryGcRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryGcRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .gc.rules.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcPrepareCommitsKey() {
  return ['repositories', '/repositories/{repository}/gc/prepare_commits', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcPrepareCommits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcPrepareCommitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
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
              ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .gc.prepare_commits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcPrepareCommitsAsyncKey() {
  return ['repositories', '/repositories/{repository}/gc/prepare_commits/async', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcPrepareCommitsAsync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcPrepareCommitsAsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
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
              ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .gc.prepare_commits.async.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryGcPrepareCommitsStatusKey(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<
    ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/gc/prepare_commits/status',
    params,
    keyArgs,
  ] as const
}

export function useGetRepositoriesRepositoryGcPrepareCommitsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryGcPrepareCommitsStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .gc.prepare_commits.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryGcPrepareCommitsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryGcPrepareCommitsStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .gc.prepare_commits.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcPrepareUncommitedKey() {
  return ['repositories', '/repositories/{repository}/gc/prepare_uncommited', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcPrepareUncommited<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcPrepareUncommitedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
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
              ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .gc.prepare_uncommited.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchProtectionSetAllowedKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/branch_protection/set_allowed',
    params,
  ] as const
}

export function useGetRepositoriesRepositoryBranchProtectionSetAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchProtectionSetAllowedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branch_protection.set_allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchProtectionSetAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchProtectionSetAllowedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branch_protection.set_allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchProtectionKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/branch_protection', params] as const
}

export function useGetRepositoriesRepositoryBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchProtectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branch_protection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryBranchProtectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .repositories(params)
          .branch_protection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchProtectionKey() {
  return ['repositories', '/repositories/{repository}/branch_protection', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['branch_protection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branch_protection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchProtectionKey() {
  return ['repositories', '/repositories/{repository}/branch_protection', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['branch_protection']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.repositories>['branch_protection']['delete']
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
              ReturnType<typeof client.repositories>['branch_protection']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['branch_protection']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .branch_protection.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryPullsKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/pulls', params, keyArgs] as const
}

export function useGetRepositoriesRepositoryPulls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryPullsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).pulls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryPulls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryPullsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).pulls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryPullsKey() {
  return ['repositories', '/repositories/{repository}/pulls', 'POST'] as const
}

export function usePostRepositoriesRepositoryPulls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryPullsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.repositories(params).pulls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryPullsPullRequestKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/pulls/{pull_request}',
    params,
    params2,
  ] as const
}

export function useGetRepositoriesRepositoryPullsPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryPullsPullRequestKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).pulls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryPullsPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRepositoriesRepositoryPullsPullRequestKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.repositories(params).pulls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRepositoriesRepositoryPullsPullRequestKey() {
  return ['repositories', '/repositories/{repository}/pulls/{pull_request}', 'PATCH'] as const
}

export function usePatchRepositoriesRepositoryPullsPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRepositoriesRepositoryPullsPullRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']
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
              ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .pulls(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryPullsPullRequestMergeKey() {
  return ['repositories', '/repositories/{repository}/pulls/{pull_request}/merge', 'PUT'] as const
}

export function usePutRepositoriesRepositoryPullsPullRequestMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryPullsPullRequestMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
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
              ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .repositories(params)
          .pulls(params2)
          .merge.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthcheckKey() {
  return ['healthcheck', '/healthcheck'] as const
}

export function useGetHealthcheck<
  TError = Exclude<Awaited<ReturnType<typeof client.healthcheck.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.healthcheck.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthcheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.healthcheck.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthcheck<
  TError = Exclude<Awaited<ReturnType<typeof client.healthcheck.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.healthcheck.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthcheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.healthcheck.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigKey() {
  return ['config', '/config'] as const
}

export function useGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigVersionKey() {
  return ['config', '/config/version'] as const
}

export function useGetConfigVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.config.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.config.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigStorageKey() {
  return ['config', '/config/storage'] as const
}

export function useGetConfigStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.config.storage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.storage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigStorageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.storage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.config.storage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.storage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigStorageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.storage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigGarbageCollectionKey() {
  return ['config', '/config/garbage-collection'] as const
}

export function useGetConfigGarbageCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.config)['garbage-collection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigGarbageCollectionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config['garbage-collection'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigGarbageCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.config)['garbage-collection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigGarbageCollectionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config['garbage-collection'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStatisticsKey() {
  return ['statistics', '/statistics', 'POST'] as const
}

export function usePostStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.statistics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.statistics.post>[0]
      options?: Parameters<typeof client.statistics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.statistics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.statistics.post>[0]
        options?: Parameters<typeof client.statistics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.statistics.post>[0]
            options?: Parameters<typeof client.statistics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.statistics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageReportSummaryKey() {
  return ['usage-report', '/usage-report/summary'] as const
}

export function useGetUsageReportSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['usage-report']['summary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsageReportSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usage-report'].summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageReportSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['usage-report']['summary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsageReportSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usage-report'].summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
