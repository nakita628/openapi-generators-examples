import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1UsersKey(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users', keyArgs] as const
}

export function useGetApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersKey() {
  return ['api', '/api/v1/users', 'POST'] as const
}

export function usePostApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.post>[0]
      options?: Parameters<typeof client.api.v1.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.post>[0]
        options?: Parameters<typeof client.api.v1.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.post>[0]
            options?: Parameters<typeof client.api.v1.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersMeKey() {
  return ['api', '/api/v1/users/me'] as const
}

export function useGetApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersUserIdKey(params: Parameters<typeof client.api.v1.users>[0]) {
  return ['api', '/api/v1/users/{userId}', params] as const
}

export function useGetApiV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1UsersUserIdKey() {
  return ['api', '/api/v1/users/{userId}', 'PUT'] as const
}

export function usePutApiV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersUserIdAppLinksKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{userId}/appLinks', params] as const
}

export function useGetApiV1UsersUserIdAppLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['appLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdAppLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).appLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersUserIdAppLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['appLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdAppLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).appLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdCredentialsChangePasswordKey() {
  return ['api', '/api/v1/users/{userId}/credentials/change_password', 'POST'] as const
}

export function usePostApiV1UsersUserIdCredentialsChangePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdCredentialsChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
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
              ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .credentials.change_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdCredentialsChangeRecoveryQuestionKey() {
  return ['api', '/api/v1/users/{userId}/credentials/change_recovery_question', 'POST'] as const
}

export function usePostApiV1UsersUserIdCredentialsChangeRecoveryQuestion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.users
            >['credentials']['change_recovery_question']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdCredentialsChangeRecoveryQuestionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.users
            >['credentials']['change_recovery_question']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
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
                typeof client.api.v1.users
              >['credentials']['change_recovery_question']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.users
              >['credentials']['change_recovery_question']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .credentials.change_recovery_question.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdCredentialsForgotPasswordKey() {
  return ['api', '/api/v1/users/{userId}/credentials/forgot_password', 'POST'] as const
}

export function usePostApiV1UsersUserIdCredentialsForgotPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdCredentialsForgotPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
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
              ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .credentials.forgot_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersUserIdGroupsKey(params: Parameters<typeof client.api.v1.users>[0]) {
  return ['api', '/api/v1/users/{userId}/groups', params] as const
}

export function useGetApiV1UsersUserIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersUserIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleActivateKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/activate', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleDeactivateKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/deactivate', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleExpirePasswordKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/expire_password', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleExpirePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleExpirePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.expire_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleResetFactorsKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/reset_factors', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleResetFactors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleResetFactorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.reset_factors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleResetPasswordKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/reset_password', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.reset_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleSuspendKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/suspend', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.suspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleUnlockKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/unlock', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleUnlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.unlock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdLifecycleUnsuspendKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/unsuspend', 'POST'] as const
}

export function usePostApiV1UsersUserIdLifecycleUnsuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdLifecycleUnsuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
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
              ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .lifecycle.unsuspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UsersUserIdSessionsKey() {
  return ['api', '/api/v1/users/{userId}/sessions', 'DELETE'] as const
}

export function useDeleteApiV1UsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['sessions']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['sessions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersUserIdSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['sessions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .sessions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
