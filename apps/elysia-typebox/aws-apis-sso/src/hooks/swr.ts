import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAssignmentKey() {
  return ['assignment'] as const
}

export function getFederationKey() {
  return ['federation'] as const
}

export function getLogoutXAmzSsoBearerTokenKey() {
  return ['logout#x-amz-sso_bearer_token'] as const
}

export function getGetFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenKey(
  options: Parameters<
    (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'federation',
    '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
    keyArgs,
  ] as const
}

export function useGetFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.federation['credentials#role_name&account_id&x-amz-sso_bearer_token'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.federation['credentials#role_name&account_id&x-amz-sso_bearer_token'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssignmentRolesXAmzSsoBearerTokenAccountIdKey(
  options: Parameters<
    (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assignment', '/assignment/roles#x-amz-sso_bearer_token&account_id', keyArgs] as const
}

export function useGetAssignmentRolesXAmzSsoBearerTokenAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssignmentRolesXAmzSsoBearerTokenAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.assignment['roles#x-amz-sso_bearer_token&account_id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssignmentRolesXAmzSsoBearerTokenAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssignmentRolesXAmzSsoBearerTokenAccountIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.assignment['roles#x-amz-sso_bearer_token&account_id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssignmentAccountsXAmzSsoBearerTokenKey(
  options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assignment', '/assignment/accounts#x-amz-sso_bearer_token', keyArgs] as const
}

export function useGetAssignmentAccountsXAmzSsoBearerToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssignmentAccountsXAmzSsoBearerTokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.assignment['accounts#x-amz-sso_bearer_token'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssignmentAccountsXAmzSsoBearerToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssignmentAccountsXAmzSsoBearerTokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.assignment['accounts#x-amz-sso_bearer_token'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLogoutXAmzSsoBearerTokenKey() {
  return ['logout#x-amz-sso_bearer_token', '/logout#x-amz-sso_bearer_token', 'POST'] as const
}

export function usePostLogoutXAmzSsoBearerToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['logout#x-amz-sso_bearer_token']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['logout#x-amz-sso_bearer_token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[0]
      options: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLogoutXAmzSsoBearerTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['logout#x-amz-sso_bearer_token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[0]
        options: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[0]
            options: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['logout#x-amz-sso_bearer_token'].post(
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
