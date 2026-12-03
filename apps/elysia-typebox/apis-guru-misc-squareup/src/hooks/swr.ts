import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMobileKey() {
  return ['mobile'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostMobileAuthorizationCodeKey() {
  return ['mobile', '/mobile/authorization-code', 'POST'] as const
}

export function usePostMobileAuthorizationCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mobile)['authorization-code']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.mobile)['authorization-code']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.mobile)['authorization-code']['post']>[0]
      options?: Parameters<(typeof client.mobile)['authorization-code']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMobileAuthorizationCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.mobile)['authorization-code']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.mobile)['authorization-code']['post']>[0]
        options?: Parameters<(typeof client.mobile)['authorization-code']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.mobile)['authorization-code']['post']>[0]
            options?: Parameters<(typeof client.mobile)['authorization-code']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mobile['authorization-code'].post(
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

export function getPostOauth2ClientsClientIdAccessTokenRenewKey() {
  return ['oauth2', '/oauth2/clients/{client_id}/access-token/renew', 'POST'] as const
}

export function usePostOauth2ClientsClientIdAccessTokenRenew<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2ClientsClientIdAccessTokenRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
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
              ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2
          .clients(params)
          ['access-token'].renew.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth2RevokeKey() {
  return ['oauth2', '/oauth2/revoke', 'POST'] as const
}

export function usePostOauth2Revoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.revoke.post>[0]
      options?: Parameters<typeof client.oauth2.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2RevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.revoke.post>[0]
        options?: Parameters<typeof client.oauth2.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.revoke.post>[0]
            options?: Parameters<typeof client.oauth2.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth2TokenKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function usePostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.token.post>[0]
        options?: Parameters<typeof client.oauth2.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.token.post>[0]
            options?: Parameters<typeof client.oauth2.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MeEmployeesKey(options?: Parameters<typeof client.v1.me.employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/me/employees', keyArgs] as const
}

export function useGetV1MeEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.me.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MeEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.me.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MeEmployeesKey() {
  return ['v1', '/v1/me/employees', 'POST'] as const
}

export function usePostV1MeEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.employees.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.me.employees.post>[0]
      options?: Parameters<typeof client.v1.me.employees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MeEmployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.me.employees.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.me.employees.post>[0]
        options?: Parameters<typeof client.v1.me.employees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.me.employees.post>[0]
            options?: Parameters<typeof client.v1.me.employees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.me.employees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MeEmployeesEmployeeIdKey(
  params: Parameters<typeof client.v1.me.employees>[0],
) {
  return ['v1', '/v1/me/employees/{employee_id}', params] as const
}

export function useGetV1MeEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.me.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeEmployeesEmployeeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MeEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.me.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeEmployeesEmployeeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MeEmployeesEmployeeIdKey() {
  return ['v1', '/v1/me/employees/{employee_id}', 'PUT'] as const
}

export function usePutV1MeEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MeEmployeesEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.me.employees(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MeRolesKey(options?: Parameters<typeof client.v1.me.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/me/roles', keyArgs] as const
}

export function useGetV1MeRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.me.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MeRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.me.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MeRolesKey() {
  return ['v1', '/v1/me/roles', 'POST'] as const
}

export function usePostV1MeRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.me.roles.post>[0]
      options?: Parameters<typeof client.v1.me.roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MeRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.me.roles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.me.roles.post>[0]
        options?: Parameters<typeof client.v1.me.roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.me.roles.post>[0]
            options?: Parameters<typeof client.v1.me.roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.me.roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MeRolesRoleIdKey(params: Parameters<typeof client.v1.me.roles>[0]) {
  return ['v1', '/v1/me/roles/{role_id}', params] as const
}

export function useGetV1MeRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.me.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeRolesRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MeRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.me.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MeRolesRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MeRolesRoleIdKey() {
  return ['v1', '/v1/me/roles/{role_id}', 'PUT'] as const
}

export function usePutV1MeRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MeRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.me.roles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LocationIdOrdersKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/orders', params, keyArgs] as const
}

export function useGetV1LocationIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LocationIdOrdersOrderIdKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
) {
  return ['v1', '/v1/{location_id}/orders/{order_id}', params, params2] as const
}

export function useGetV1LocationIdOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).orders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationIdOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).orders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1LocationIdOrdersOrderIdKey() {
  return ['v1', '/v1/{location_id}/orders/{order_id}', 'PUT'] as const
}

export function usePutV1LocationIdOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1LocationIdOrdersOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).orders(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LocationIdPaymentsKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/payments', params, keyArgs] as const
}

export function useGetV1LocationIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdPaymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdPaymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LocationIdPaymentsPaymentIdKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['payments']>[0],
) {
  return ['v1', '/v1/{location_id}/payments/{payment_id}', params, params2] as const
}

export function useGetV1LocationIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['payments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdPaymentsPaymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).payments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['payments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdPaymentsPaymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).payments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LocationIdRefundsKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/refunds', params, keyArgs] as const
}

export function useGetV1LocationIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdRefundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdRefundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LocationIdRefundsKey() {
  return ['v1', '/v1/{location_id}/refunds', 'POST'] as const
}

export function usePostV1LocationIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LocationIdRefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).refunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LocationIdSettlementsKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/settlements', params, keyArgs] as const
}

export function useGetV1LocationIdSettlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdSettlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationIdSettlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdSettlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LocationIdSettlementsSettlementIdKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['settlements']>[0],
) {
  return ['v1', '/v1/{location_id}/settlements/{settlement_id}', params, params2] as const
}

export function useGetV1LocationIdSettlementsSettlementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['settlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdSettlementsSettlementIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).settlements(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationIdSettlementsSettlementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['settlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdSettlementsSettlementIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).settlements(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApplePayDomainsKey() {
  return ['v2', '/v2/apple-pay/domains', 'POST'] as const
}

export function usePostV2ApplePayDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['apple-pay']['domains']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['apple-pay']['domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[0]
      options?: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApplePayDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['apple-pay']['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[0]
        options?: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[0]
            options?: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['apple-pay'].domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BankAccountsKey(
  options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bank-accounts', keyArgs] as const
}

export function useGetV2BankAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BankAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['bank-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BankAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BankAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['bank-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BankAccountsByV1IdV1BankAccountIdKey(
  params: Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0],
) {
  return ['v2', '/v2/bank-accounts/by-v1-id/{v1_bank_account_id}', params] as const
}

export function useGetV2BankAccountsByV1IdV1BankAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BankAccountsByV1IdV1BankAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['bank-accounts']
          ['by-v1-id'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BankAccountsByV1IdV1BankAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BankAccountsByV1IdV1BankAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['bank-accounts']
          ['by-v1-id'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BankAccountsBankAccountIdKey(
  params: Parameters<(typeof client.v2)['bank-accounts']>[0],
) {
  return ['v2', '/v2/bank-accounts/{bank_account_id}', params] as const
}

export function useGetV2BankAccountsBankAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BankAccountsBankAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['bank-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BankAccountsBankAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BankAccountsBankAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['bank-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2BookingsKey() {
  return ['v2', '/v2/bookings', 'POST'] as const
}

export function usePostV2Bookings<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.bookings.post>[0]
      options?: Parameters<typeof client.v2.bookings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.bookings.post>[0]
        options?: Parameters<typeof client.v2.bookings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.bookings.post>[0]
            options?: Parameters<typeof client.v2.bookings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsAvailabilitySearchKey() {
  return ['v2', '/v2/bookings/availability/search', 'POST'] as const
}

export function usePostV2BookingsAvailabilitySearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.bookings.availability.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.bookings.availability.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.bookings.availability.search.post>[0]
      options?: Parameters<typeof client.v2.bookings.availability.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsAvailabilitySearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.bookings.availability.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.bookings.availability.search.post>[0]
        options?: Parameters<typeof client.v2.bookings.availability.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.bookings.availability.search.post>[0]
            options?: Parameters<typeof client.v2.bookings.availability.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings.availability.search.post(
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

export function getGetV2BookingsBusinessBookingProfileKey() {
  return ['v2', '/v2/bookings/business-booking-profile'] as const
}

export function useGetV2BookingsBusinessBookingProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.bookings)['business-booking-profile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBusinessBookingProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.bookings['business-booking-profile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBusinessBookingProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.bookings)['business-booking-profile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBusinessBookingProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.bookings['business-booking-profile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsTeamMemberBookingProfilesKey(
  options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bookings/team-member-booking-profiles', keyArgs] as const
}

export function useGetV2BookingsTeamMemberBookingProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsTeamMemberBookingProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.bookings['team-member-booking-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsTeamMemberBookingProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsTeamMemberBookingProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.bookings['team-member-booking-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsTeamMemberBookingProfilesTeamMemberIdKey(
  params: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0],
) {
  return ['v2', '/v2/bookings/team-member-booking-profiles/{team_member_id}', params] as const
}

export function useGetV2BookingsTeamMemberBookingProfilesTeamMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsTeamMemberBookingProfilesTeamMemberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.bookings['team-member-booking-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsTeamMemberBookingProfilesTeamMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsTeamMemberBookingProfilesTeamMemberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.bookings['team-member-booking-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsBookingIdKey(params: Parameters<typeof client.v2.bookings>[0]) {
  return ['v2', '/v2/bookings/{booking_id}', params] as const
}

export function useGetV2BookingsBookingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2BookingsBookingIdKey() {
  return ['v2', '/v2/bookings/{booking_id}', 'PUT'] as const
}

export function usePutV2BookingsBookingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.bookings>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2BookingsBookingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.bookings>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.bookings>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingIdCancelKey() {
  return ['v2', '/v2/bookings/{booking_id}/cancel', 'POST'] as const
}

export function usePostV2BookingsBookingIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CardsKey(options?: Parameters<typeof client.v2.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cards', keyArgs] as const
}

export function useGetV2Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CardsKey() {
  return ['v2', '/v2/cards', 'POST'] as const
}

export function usePostV2Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.cards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.cards.post>[0]
      options?: Parameters<typeof client.v2.cards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.cards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.cards.post>[0]
        options?: Parameters<typeof client.v2.cards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.cards.post>[0]
            options?: Parameters<typeof client.v2.cards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.cards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CardsCardIdKey(params: Parameters<typeof client.v2.cards>[0]) {
  return ['v2', '/v2/cards/{card_id}', params] as const
}

export function useGetV2CardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CardsCardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CardsCardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CardsCardIdDisableKey() {
  return ['v2', '/v2/cards/{card_id}/disable', 'POST'] as const
}

export function usePostV2CardsCardIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.cards>['disable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.cards>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CardsCardIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.cards>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.cards(params).disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CashDrawersShiftsKey(
  options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts', keyArgs] as const
}

export function useGetV2CashDrawersShifts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CashDrawersShiftsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['cash-drawers'].shifts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CashDrawersShifts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CashDrawersShiftsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['cash-drawers'].shifts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CashDrawersShiftsShiftIdKey(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts/{shift_id}', params, keyArgs] as const
}

export function useGetV2CashDrawersShiftsShiftId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CashDrawersShiftsShiftIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['cash-drawers'].shifts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CashDrawersShiftsShiftId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CashDrawersShiftsShiftIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['cash-drawers'].shifts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CashDrawersShiftsShiftIdEventsKey(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts/{shift_id}/events', params, keyArgs] as const
}

export function useGetV2CashDrawersShiftsShiftIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CashDrawersShiftsShiftIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['cash-drawers']
          .shifts(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CashDrawersShiftsShiftIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CashDrawersShiftsShiftIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['cash-drawers']
          .shifts(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CatalogBatchDeleteKey() {
  return ['v2', '/v2/catalog/batch-delete', 'POST'] as const
}

export function usePostV2CatalogBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['batch-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.catalog)['batch-delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[0]
        options?: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[0]
            options?: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog['batch-delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CatalogBatchRetrieveKey() {
  return ['v2', '/v2/catalog/batch-retrieve', 'POST'] as const
}

export function usePostV2CatalogBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-retrieve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogBatchRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.catalog)['batch-retrieve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[0]
        options?: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[0]
            options?: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog['batch-retrieve'].post(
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

export function getPostV2CatalogBatchUpsertKey() {
  return ['v2', '/v2/catalog/batch-upsert', 'POST'] as const
}

export function usePostV2CatalogBatchUpsert<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-upsert']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['batch-upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogBatchUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.catalog)['batch-upsert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[0]
        options?: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[0]
            options?: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog['batch-upsert'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CatalogInfoKey() {
  return ['v2', '/v2/catalog/info'] as const
}

export function useGetV2CatalogInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.catalog.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2CatalogInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.catalog.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CatalogInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.catalog.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2CatalogInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.catalog.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CatalogListKey(options?: Parameters<typeof client.v2.catalog.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/list', keyArgs] as const
}

export function useGetV2CatalogList<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.catalog.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CatalogListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.catalog.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CatalogList<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.catalog.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CatalogListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.catalog.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CatalogObjectKey() {
  return ['v2', '/v2/catalog/object', 'POST'] as const
}

export function usePostV2CatalogObject<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.object.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.object.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.catalog.object.post>[0]
      options?: Parameters<typeof client.v2.catalog.object.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.catalog.object.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.catalog.object.post>[0]
        options?: Parameters<typeof client.v2.catalog.object.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.catalog.object.post>[0]
            options?: Parameters<typeof client.v2.catalog.object.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog.object.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CatalogObjectObjectIdKey(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/object/{object_id}', params, keyArgs] as const
}

export function useGetV2CatalogObjectObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CatalogObjectObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.catalog.object(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CatalogObjectObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CatalogObjectObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.catalog.object(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2CatalogObjectObjectIdKey() {
  return ['v2', '/v2/catalog/object/{object_id}', 'DELETE'] as const
}

export function useDeleteV2CatalogObjectObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CatalogObjectObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog.object(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CatalogSearchKey() {
  return ['v2', '/v2/catalog/search', 'POST'] as const
}

export function usePostV2CatalogSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.catalog.search.post>[0]
      options?: Parameters<typeof client.v2.catalog.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.catalog.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.catalog.search.post>[0]
        options?: Parameters<typeof client.v2.catalog.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.catalog.search.post>[0]
            options?: Parameters<typeof client.v2.catalog.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CatalogSearchCatalogItemsKey() {
  return ['v2', '/v2/catalog/search-catalog-items', 'POST'] as const
}

export function usePostV2CatalogSearchCatalogItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['search-catalog-items']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['search-catalog-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogSearchCatalogItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.catalog)['search-catalog-items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[0]
        options?: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[0]
            options?: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog['search-catalog-items'].post(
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

export function getPostV2CatalogUpdateItemModifierListsKey() {
  return ['v2', '/v2/catalog/update-item-modifier-lists', 'POST'] as const
}

export function usePostV2CatalogUpdateItemModifierLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogUpdateItemModifierListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[0]
        options?: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[0]
            options?: Parameters<
              (typeof client.v2.catalog)['update-item-modifier-lists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog['update-item-modifier-lists'].post(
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

export function getPostV2CatalogUpdateItemTaxesKey() {
  return ['v2', '/v2/catalog/update-item-taxes', 'POST'] as const
}

export function usePostV2CatalogUpdateItemTaxes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['update-item-taxes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['update-item-taxes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CatalogUpdateItemTaxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.catalog)['update-item-taxes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[0]
        options?: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[0]
            options?: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.catalog['update-item-taxes'].post(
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

export function getGetV2CustomersKey(options?: Parameters<typeof client.v2.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers', keyArgs] as const
}

export function useGetV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomersKey() {
  return ['v2', '/v2/customers', 'POST'] as const
}

export function usePostV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.customers.post>[0]
      options?: Parameters<typeof client.v2.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.customers.post>[0]
        options?: Parameters<typeof client.v2.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.customers.post>[0]
            options?: Parameters<typeof client.v2.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersGroupsKey(
  options?: Parameters<typeof client.v2.customers.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/groups', keyArgs] as const
}

export function useGetV2CustomersGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.customers.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.customers.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomersGroupsKey() {
  return ['v2', '/v2/customers/groups', 'POST'] as const
}

export function usePostV2CustomersGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.customers.groups.post>[0]
      options?: Parameters<typeof client.v2.customers.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.customers.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.customers.groups.post>[0]
        options?: Parameters<typeof client.v2.customers.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.customers.groups.post>[0]
            options?: Parameters<typeof client.v2.customers.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersGroupsGroupIdKey(
  params: Parameters<typeof client.v2.customers.groups>[0],
) {
  return ['v2', '/v2/customers/groups/{group_id}', params] as const
}

export function useGetV2CustomersGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CustomersGroupsGroupIdKey() {
  return ['v2', '/v2/customers/groups/{group_id}', 'PUT'] as const
}

export function usePutV2CustomersGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CustomersGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers.groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2CustomersGroupsGroupIdKey() {
  return ['v2', '/v2/customers/groups/{group_id}', 'DELETE'] as const
}

export function useDeleteV2CustomersGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomersGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers
          .groups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CustomersSearchKey() {
  return ['v2', '/v2/customers/search', 'POST'] as const
}

export function usePostV2CustomersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.customers.search.post>[0]
      options?: Parameters<typeof client.v2.customers.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.customers.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.customers.search.post>[0]
        options?: Parameters<typeof client.v2.customers.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.customers.search.post>[0]
            options?: Parameters<typeof client.v2.customers.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomersSegmentsKey(
  options?: Parameters<typeof client.v2.customers.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/segments', keyArgs] as const
}

export function useGetV2CustomersSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customers.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customers.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersSegmentsSegmentIdKey(
  params: Parameters<typeof client.v2.customers.segments>[0],
) {
  return ['v2', '/v2/customers/segments/{segment_id}', params] as const
}

export function useGetV2CustomersSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersSegmentsSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersSegmentsSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdKey(params: Parameters<typeof client.v2.customers>[0]) {
  return ['v2', '/v2/customers/{customer_id}', params] as const
}

export function useGetV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CustomersCustomerIdKey() {
  return ['v2', '/v2/customers/{customer_id}', 'PUT'] as const
}

export function usePutV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2CustomersCustomerIdKey() {
  return ['v2', '/v2/customers/{customer_id}', 'DELETE'] as const
}

export function useDeleteV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CustomersCustomerIdCardsKey() {
  return ['v2', '/v2/customers/{customer_id}/cards', 'POST'] as const
}

export function usePostV2CustomersCustomerIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['cards']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['cards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomersCustomerIdCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['cards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customers(params).cards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2CustomersCustomerIdCardsCardIdKey() {
  return ['v2', '/v2/customers/{customer_id}/cards/{card_id}', 'DELETE'] as const
}

export function useDeleteV2CustomersCustomerIdCardsCardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['cards']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomersCustomerIdCardsCardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .cards(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2CustomersCustomerIdGroupsGroupIdKey() {
  return ['v2', '/v2/customers/{customer_id}/groups/{group_id}', 'PUT'] as const
}

export function usePutV2CustomersCustomerIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CustomersCustomerIdGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>[1]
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
              ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .groups(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2CustomersCustomerIdGroupsGroupIdKey() {
  return ['v2', '/v2/customers/{customer_id}/groups/{group_id}', 'DELETE'] as const
}

export function useDeleteV2CustomersCustomerIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CustomersCustomerIdGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customers(params)
          .groups(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DevicesCodesKey(
  options?: Parameters<typeof client.v2.devices.codes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/devices/codes', keyArgs] as const
}

export function useGetV2DevicesCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.devices.codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DevicesCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.devices.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DevicesCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.devices.codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DevicesCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.devices.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DevicesCodesKey() {
  return ['v2', '/v2/devices/codes', 'POST'] as const
}

export function usePostV2DevicesCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.devices.codes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.devices.codes.post>[0]
      options?: Parameters<typeof client.v2.devices.codes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DevicesCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.devices.codes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.devices.codes.post>[0]
        options?: Parameters<typeof client.v2.devices.codes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.devices.codes.post>[0]
            options?: Parameters<typeof client.v2.devices.codes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.devices.codes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DevicesCodesIdKey(params: Parameters<typeof client.v2.devices.codes>[0]) {
  return ['v2', '/v2/devices/codes/{id}', params] as const
}

export function useGetV2DevicesCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.devices.codes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.devices.codes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DevicesCodesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.devices.codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DevicesCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.devices.codes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.devices.codes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DevicesCodesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.devices.codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DisputesKey(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes', keyArgs] as const
}

export function useGetV2Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DisputesDisputeIdKey(params: Parameters<typeof client.v2.disputes>[0]) {
  return ['v2', '/v2/disputes/{dispute_id}', params] as const
}

export function useGetV2DisputesDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DisputesDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DisputesDisputeIdAcceptKey() {
  return ['v2', '/v2/disputes/{dispute_id}/accept', 'POST'] as const
}

export function usePostV2DisputesDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['accept']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DisputesDisputeIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.disputes(params).accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DisputesDisputeIdEvidenceKey(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{dispute_id}/evidence', params, keyArgs] as const
}

export function useGetV2DisputesDisputeIdEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeIdEvidenceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes(params).evidence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DisputesDisputeIdEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeIdEvidenceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes(params).evidence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DisputesDisputeIdEvidenceTextKey() {
  return ['v2', '/v2/disputes/{dispute_id}/evidence-text', 'POST'] as const
}

export function usePostV2DisputesDisputeIdEvidenceText<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DisputesDisputeIdEvidenceTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .disputes(params)
          ['evidence-text'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DisputesDisputeIdEvidenceEvidenceIdKey(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
) {
  return ['v2', '/v2/disputes/{dispute_id}/evidence/{evidence_id}', params, params2] as const
}

export function useGetV2DisputesDisputeIdEvidenceEvidenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeIdEvidenceEvidenceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .disputes(params)
          .evidence(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DisputesDisputeIdEvidenceEvidenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeIdEvidenceEvidenceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .disputes(params)
          .evidence(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2DisputesDisputeIdEvidenceEvidenceIdKey() {
  return ['v2', '/v2/disputes/{dispute_id}/evidence/{evidence_id}', 'DELETE'] as const
}

export function useDeleteV2DisputesDisputeIdEvidenceEvidenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2DisputesDisputeIdEvidenceEvidenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .disputes(params)
          .evidence(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2DisputesDisputeIdSubmitEvidenceKey() {
  return ['v2', '/v2/disputes/{dispute_id}/submit-evidence', 'POST'] as const
}

export function usePostV2DisputesDisputeIdSubmitEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DisputesDisputeIdSubmitEvidenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.disputes>['submit-evidence']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .disputes(params)
          ['submit-evidence'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmployeesKey(options?: Parameters<typeof client.v2.employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/employees', keyArgs] as const
}

export function useGetV2Employees<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Employees<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmployeesIdKey(params: Parameters<typeof client.v2.employees>[0]) {
  return ['v2', '/v2/employees/{id}', params] as const
}

export function useGetV2EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmployeesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmployeesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2GiftCardsKey(
  options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/gift-cards', keyArgs] as const
}

export function useGetV2GiftCards<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GiftCardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['gift-cards'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GiftCards<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GiftCardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['gift-cards'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2GiftCardsKey() {
  return ['v2', '/v2/gift-cards', 'POST'] as const
}

export function usePostV2GiftCards<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['gift-cards']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GiftCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['gift-cards']['post']>[0]
        options?: Parameters<(typeof client.v2)['gift-cards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['gift-cards']['post']>[0]
            options?: Parameters<(typeof client.v2)['gift-cards']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['gift-cards'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2GiftCardsActivitiesKey(
  options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/gift-cards/activities', keyArgs] as const
}

export function useGetV2GiftCardsActivities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GiftCardsActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['gift-cards'].activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GiftCardsActivities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GiftCardsActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['gift-cards'].activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2GiftCardsActivitiesKey() {
  return ['v2', '/v2/gift-cards/activities', 'POST'] as const
}

export function usePostV2GiftCardsActivities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GiftCardsActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[0]
        options?: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[0]
            options?: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['gift-cards'].activities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2GiftCardsFromGanKey() {
  return ['v2', '/v2/gift-cards/from-gan', 'POST'] as const
}

export function usePostV2GiftCardsFromGan<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-gan']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-gan']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GiftCardsFromGanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-gan']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[0]
        options?: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[0]
            options?: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['gift-cards']['from-gan'].post(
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

export function getPostV2GiftCardsFromNonceKey() {
  return ['v2', '/v2/gift-cards/from-nonce', 'POST'] as const
}

export function usePostV2GiftCardsFromNonce<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-nonce']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-nonce']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GiftCardsFromNonceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-nonce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[0]
        options?: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[0]
            options?: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['gift-cards']['from-nonce'].post(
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

export function getPostV2GiftCardsGiftCardIdLinkCustomerKey() {
  return ['v2', '/v2/gift-cards/{gift_card_id}/link-customer', 'POST'] as const
}

export function usePostV2GiftCardsGiftCardIdLinkCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GiftCardsGiftCardIdLinkCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']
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
              ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['gift-cards'](params)['link-customer'].post(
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

export function getPostV2GiftCardsGiftCardIdUnlinkCustomerKey() {
  return ['v2', '/v2/gift-cards/{gift_card_id}/unlink-customer', 'POST'] as const
}

export function usePostV2GiftCardsGiftCardIdUnlinkCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GiftCardsGiftCardIdUnlinkCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']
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
              ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['gift-cards'](params)['unlink-customer'].post(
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

export function getGetV2GiftCardsIdKey(params: Parameters<(typeof client.v2)['gift-cards']>[0]) {
  return ['v2', '/v2/gift-cards/{id}', params] as const
}

export function useGetV2GiftCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GiftCardsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['gift-cards'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GiftCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GiftCardsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['gift-cards'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InventoryAdjustmentAdjustmentIdKey(
  params: Parameters<typeof client.v2.inventory.adjustment>[0],
) {
  return ['v2', '/v2/inventory/adjustment/{adjustment_id}', params] as const
}

export function useGetV2InventoryAdjustmentAdjustmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryAdjustmentAdjustmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory.adjustment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventoryAdjustmentAdjustmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryAdjustmentAdjustmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory.adjustment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InventoryAdjustmentsAdjustmentIdKey(
  params: Parameters<typeof client.v2.inventory.adjustments>[0],
) {
  return ['v2', '/v2/inventory/adjustments/{adjustment_id}', params] as const
}

export function useGetV2InventoryAdjustmentsAdjustmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryAdjustmentsAdjustmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory.adjustments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventoryAdjustmentsAdjustmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryAdjustmentsAdjustmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory.adjustments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2InventoryBatchChangeKey() {
  return ['v2', '/v2/inventory/batch-change', 'POST'] as const
}

export function usePostV2InventoryBatchChange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-change']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory)['batch-change']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventoryBatchChangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.inventory)['batch-change']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[0]
        options?: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[0]
            options?: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventory['batch-change'].post(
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

export function getPostV2InventoryBatchRetrieveChangesKey() {
  return ['v2', '/v2/inventory/batch-retrieve-changes', 'POST'] as const
}

export function usePostV2InventoryBatchRetrieveChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventoryBatchRetrieveChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[0]
        options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[0]
            options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventory['batch-retrieve-changes'].post(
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

export function getPostV2InventoryBatchRetrieveCountsKey() {
  return ['v2', '/v2/inventory/batch-retrieve-counts', 'POST'] as const
}

export function usePostV2InventoryBatchRetrieveCounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventoryBatchRetrieveCountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[0]
        options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[0]
            options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventory['batch-retrieve-counts'].post(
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

export function getPostV2InventoryChangesBatchCreateKey() {
  return ['v2', '/v2/inventory/changes/batch-create', 'POST'] as const
}

export function usePostV2InventoryChangesBatchCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventoryChangesBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[0]
        options?: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[0]
            options?: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventory.changes['batch-create'].post(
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

export function getPostV2InventoryChangesBatchRetrieveKey() {
  return ['v2', '/v2/inventory/changes/batch-retrieve', 'POST'] as const
}

export function usePostV2InventoryChangesBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventoryChangesBatchRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[0]
        options?: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[0]
            options?: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventory.changes['batch-retrieve'].post(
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

export function getPostV2InventoryCountsBatchRetrieveKey() {
  return ['v2', '/v2/inventory/counts/batch-retrieve', 'POST'] as const
}

export function usePostV2InventoryCountsBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventoryCountsBatchRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[0]
        options?: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[0]
            options?: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventory.counts['batch-retrieve'].post(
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

export function getGetV2InventoryPhysicalCountPhysicalCountIdKey(
  params: Parameters<(typeof client.v2.inventory)['physical-count']>[0],
) {
  return ['v2', '/v2/inventory/physical-count/{physical_count_id}', params] as const
}

export function useGetV2InventoryPhysicalCountPhysicalCountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-count']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryPhysicalCountPhysicalCountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.inventory['physical-count'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventoryPhysicalCountPhysicalCountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-count']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryPhysicalCountPhysicalCountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.inventory['physical-count'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InventoryPhysicalCountsPhysicalCountIdKey(
  params: Parameters<(typeof client.v2.inventory)['physical-counts']>[0],
) {
  return ['v2', '/v2/inventory/physical-counts/{physical_count_id}', params] as const
}

export function useGetV2InventoryPhysicalCountsPhysicalCountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-counts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryPhysicalCountsPhysicalCountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.inventory['physical-counts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventoryPhysicalCountsPhysicalCountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-counts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryPhysicalCountsPhysicalCountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.inventory['physical-counts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InventoryTransfersTransferIdKey(
  params: Parameters<typeof client.v2.inventory.transfers>[0],
) {
  return ['v2', '/v2/inventory/transfers/{transfer_id}', params] as const
}

export function useGetV2InventoryTransfersTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory.transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryTransfersTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory.transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventoryTransfersTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory.transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryTransfersTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory.transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InventoryCatalogObjectIdKey(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventory/{catalog_object_id}', params, keyArgs] as const
}

export function useGetV2InventoryCatalogObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryCatalogObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventoryCatalogObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryCatalogObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InventoryCatalogObjectIdChangesKey(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventory/{catalog_object_id}/changes', params, keyArgs] as const
}

export function useGetV2InventoryCatalogObjectIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryCatalogObjectIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventoryCatalogObjectIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventoryCatalogObjectIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventory(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InvoicesKey(options: Parameters<typeof client.v2.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoices', keyArgs] as const
}

export function useGetV2Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2InvoicesKey() {
  return ['v2', '/v2/invoices', 'POST'] as const
}

export function usePostV2Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.invoices.post>[0]
      options?: Parameters<typeof client.v2.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.invoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.invoices.post>[0]
        options?: Parameters<typeof client.v2.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.invoices.post>[0]
            options?: Parameters<typeof client.v2.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicesSearchKey() {
  return ['v2', '/v2/invoices/search', 'POST'] as const
}

export function usePostV2InvoicesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.invoices.search.post>[0]
      options?: Parameters<typeof client.v2.invoices.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.invoices.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.invoices.search.post>[0]
        options?: Parameters<typeof client.v2.invoices.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.invoices.search.post>[0]
            options?: Parameters<typeof client.v2.invoices.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoices.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InvoicesInvoiceIdKey(params: Parameters<typeof client.v2.invoices>[0]) {
  return ['v2', '/v2/invoices/{invoice_id}', params] as const
}

export function useGetV2InvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2InvoicesInvoiceIdKey() {
  return ['v2', '/v2/invoices/{invoice_id}', 'PUT'] as const
}

export function usePutV2InvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2InvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2InvoicesInvoiceIdKey() {
  return ['v2', '/v2/invoices/{invoice_id}', 'DELETE'] as const
}

export function useDeleteV2InvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2InvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicesInvoiceIdCancelKey() {
  return ['v2', '/v2/invoices/{invoice_id}/cancel', 'POST'] as const
}

export function usePostV2InvoicesInvoiceIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicesInvoiceIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoices(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicesInvoiceIdPublishKey() {
  return ['v2', '/v2/invoices/{invoice_id}/publish', 'POST'] as const
}

export function usePostV2InvoicesInvoiceIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicesInvoiceIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoices(params).publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LaborBreakTypesKey(
  options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/break-types', keyArgs] as const
}

export function useGetV2LaborBreakTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborBreakTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['break-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborBreakTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborBreakTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['break-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LaborBreakTypesKey() {
  return ['v2', '/v2/labor/break-types', 'POST'] as const
}

export function usePostV2LaborBreakTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['break-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.labor)['break-types']['post']>[0]
      options?: Parameters<(typeof client.v2.labor)['break-types']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LaborBreakTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['break-types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.labor)['break-types']['post']>[0]
        options?: Parameters<(typeof client.v2.labor)['break-types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.labor)['break-types']['post']>[0]
            options?: Parameters<(typeof client.v2.labor)['break-types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor['break-types'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LaborBreakTypesIdKey(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
) {
  return ['v2', '/v2/labor/break-types/{id}', params] as const
}

export function useGetV2LaborBreakTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborBreakTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['break-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborBreakTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborBreakTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['break-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2LaborBreakTypesIdKey() {
  return ['v2', '/v2/labor/break-types/{id}', 'PUT'] as const
}

export function usePutV2LaborBreakTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2LaborBreakTypesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor['break-types'](params).put(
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

export function getDeleteV2LaborBreakTypesIdKey() {
  return ['v2', '/v2/labor/break-types/{id}', 'DELETE'] as const
}

export function useDeleteV2LaborBreakTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2LaborBreakTypesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor['break-types'](params).delete(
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

export function getGetV2LaborEmployeeWagesKey(
  options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/employee-wages', keyArgs] as const
}

export function useGetV2LaborEmployeeWages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborEmployeeWagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['employee-wages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborEmployeeWages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborEmployeeWagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['employee-wages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LaborEmployeeWagesIdKey(
  params: Parameters<(typeof client.v2.labor)['employee-wages']>[0],
) {
  return ['v2', '/v2/labor/employee-wages/{id}', params] as const
}

export function useGetV2LaborEmployeeWagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['employee-wages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborEmployeeWagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['employee-wages'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborEmployeeWagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['employee-wages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborEmployeeWagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['employee-wages'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LaborShiftsKey() {
  return ['v2', '/v2/labor/shifts', 'POST'] as const
}

export function usePostV2LaborShifts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.labor.shifts.post>[0]
      options?: Parameters<typeof client.v2.labor.shifts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LaborShiftsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.labor.shifts.post>[0]
        options?: Parameters<typeof client.v2.labor.shifts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.labor.shifts.post>[0]
            options?: Parameters<typeof client.v2.labor.shifts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor.shifts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LaborShiftsSearchKey() {
  return ['v2', '/v2/labor/shifts/search', 'POST'] as const
}

export function usePostV2LaborShiftsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.labor.shifts.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.labor.shifts.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.labor.shifts.search.post>[0]
      options?: Parameters<typeof client.v2.labor.shifts.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LaborShiftsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.labor.shifts.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.labor.shifts.search.post>[0]
        options?: Parameters<typeof client.v2.labor.shifts.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.labor.shifts.search.post>[0]
            options?: Parameters<typeof client.v2.labor.shifts.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor.shifts.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LaborShiftsIdKey(params: Parameters<typeof client.v2.labor.shifts>[0]) {
  return ['v2', '/v2/labor/shifts/{id}', params] as const
}

export function useGetV2LaborShiftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborShiftsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor.shifts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborShiftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborShiftsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor.shifts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2LaborShiftsIdKey() {
  return ['v2', '/v2/labor/shifts/{id}', 'PUT'] as const
}

export function usePutV2LaborShiftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2LaborShiftsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor.shifts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2LaborShiftsIdKey() {
  return ['v2', '/v2/labor/shifts/{id}', 'DELETE'] as const
}

export function useDeleteV2LaborShiftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2LaborShiftsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor.shifts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LaborTeamMemberWagesKey(
  options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/team-member-wages', keyArgs] as const
}

export function useGetV2LaborTeamMemberWages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborTeamMemberWagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['team-member-wages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborTeamMemberWages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborTeamMemberWagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['team-member-wages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LaborTeamMemberWagesIdKey(
  params: Parameters<(typeof client.v2.labor)['team-member-wages']>[0],
) {
  return ['v2', '/v2/labor/team-member-wages/{id}', params] as const
}

export function useGetV2LaborTeamMemberWagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['team-member-wages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborTeamMemberWagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.labor['team-member-wages'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborTeamMemberWagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['team-member-wages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborTeamMemberWagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.labor['team-member-wages'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LaborWorkweekConfigsKey(
  options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/workweek-configs', keyArgs] as const
}

export function useGetV2LaborWorkweekConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborWorkweekConfigsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['workweek-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LaborWorkweekConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LaborWorkweekConfigsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.labor['workweek-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2LaborWorkweekConfigsIdKey() {
  return ['v2', '/v2/labor/workweek-configs/{id}', 'PUT'] as const
}

export function usePutV2LaborWorkweekConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['workweek-configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2LaborWorkweekConfigsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.labor['workweek-configs'](params).put(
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

export function getGetV2LocationsKey() {
  return ['v2', '/v2/locations'] as const
}

export function useGetV2Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2LocationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2LocationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LocationsKey() {
  return ['v2', '/v2/locations', 'POST'] as const
}

export function usePostV2Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.locations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.locations.post>[0]
      options?: Parameters<typeof client.v2.locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.locations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.locations.post>[0]
        options?: Parameters<typeof client.v2.locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.locations.post>[0]
            options?: Parameters<typeof client.v2.locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LocationsLocationIdKey(params: Parameters<typeof client.v2.locations>[0]) {
  return ['v2', '/v2/locations/{location_id}', params] as const
}

export function useGetV2LocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2LocationsLocationIdKey() {
  return ['v2', '/v2/locations/{location_id}', 'PUT'] as const
}

export function usePutV2LocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.locations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.locations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2LocationsLocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.locations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.locations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.locations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.locations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.locations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LocationsLocationIdCheckoutsKey() {
  return ['v2', '/v2/locations/{location_id}/checkouts', 'POST'] as const
}

export function usePostV2LocationsLocationIdCheckouts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['checkouts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['checkouts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LocationsLocationIdCheckoutsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['checkouts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .locations(params)
          .checkouts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LocationsLocationIdRefundsKey(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/{location_id}/refunds', params, keyArgs] as const
}

export function useGetV2LocationsLocationIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdRefundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations(params).refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LocationsLocationIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdRefundsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations(params).refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LocationsLocationIdTransactionsKey(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/{location_id}/transactions', params, keyArgs] as const
}

export function useGetV2LocationsLocationIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations(params).transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LocationsLocationIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.locations(params).transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LocationsLocationIdTransactionsKey() {
  return ['v2', '/v2/locations/{location_id}/transactions', 'POST'] as const
}

export function usePostV2LocationsLocationIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LocationsLocationIdTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .locations(params)
          .transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LocationsLocationIdTransactionsTransactionIdKey(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
) {
  return [
    'v2',
    '/v2/locations/{location_id}/transactions/{transaction_id}',
    params,
    params2,
  ] as const
}

export function useGetV2LocationsLocationIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdTransactionsTransactionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .locations(params)
          .transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LocationsLocationIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LocationsLocationIdTransactionsTransactionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .locations(params)
          .transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LocationsLocationIdTransactionsTransactionIdCaptureKey() {
  return [
    'v2',
    '/v2/locations/{location_id}/transactions/{transaction_id}/capture',
    'POST',
  ] as const
}

export function usePostV2LocationsLocationIdTransactionsTransactionIdCapture<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LocationsLocationIdTransactionsTransactionIdCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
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
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .locations(params)
          .transactions(params2)
          .capture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LocationsLocationIdTransactionsTransactionIdRefundKey() {
  return ['v2', '/v2/locations/{location_id}/transactions/{transaction_id}/refund', 'POST'] as const
}

export function usePostV2LocationsLocationIdTransactionsTransactionIdRefund<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LocationsLocationIdTransactionsTransactionIdRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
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
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .locations(params)
          .transactions(params2)
          .refund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LocationsLocationIdTransactionsTransactionIdVoidKey() {
  return ['v2', '/v2/locations/{location_id}/transactions/{transaction_id}/void', 'POST'] as const
}

export function usePostV2LocationsLocationIdTransactionsTransactionIdVoid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LocationsLocationIdTransactionsTransactionIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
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
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .locations(params)
          .transactions(params2)
          .void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LoyaltyAccountsKey() {
  return ['v2', '/v2/loyalty/accounts', 'POST'] as const
}

export function usePostV2LoyaltyAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.loyalty.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.loyalty.accounts.post>[0]
      options?: Parameters<typeof client.v2.loyalty.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.loyalty.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.loyalty.accounts.post>[0]
        options?: Parameters<typeof client.v2.loyalty.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.loyalty.accounts.post>[0]
            options?: Parameters<typeof client.v2.loyalty.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LoyaltyAccountsSearchKey() {
  return ['v2', '/v2/loyalty/accounts/search', 'POST'] as const
}

export function usePostV2LoyaltyAccountsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.loyalty.accounts.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.loyalty.accounts.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.loyalty.accounts.search.post>[0]
      options?: Parameters<typeof client.v2.loyalty.accounts.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyAccountsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.loyalty.accounts.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.loyalty.accounts.search.post>[0]
        options?: Parameters<typeof client.v2.loyalty.accounts.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.loyalty.accounts.search.post>[0]
            options?: Parameters<typeof client.v2.loyalty.accounts.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty.accounts.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LoyaltyAccountsAccountIdKey(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
) {
  return ['v2', '/v2/loyalty/accounts/{account_id}', params] as const
}

export function useGetV2LoyaltyAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoyaltyAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LoyaltyAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoyaltyAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LoyaltyAccountsAccountIdAccumulateKey() {
  return ['v2', '/v2/loyalty/accounts/{account_id}/accumulate', 'POST'] as const
}

export function usePostV2LoyaltyAccountsAccountIdAccumulate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyAccountsAccountIdAccumulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty
          .accounts(params)
          .accumulate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LoyaltyAccountsAccountIdAdjustKey() {
  return ['v2', '/v2/loyalty/accounts/{account_id}/adjust', 'POST'] as const
}

export function usePostV2LoyaltyAccountsAccountIdAdjust<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyAccountsAccountIdAdjustKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty
          .accounts(params)
          .adjust.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LoyaltyEventsSearchKey() {
  return ['v2', '/v2/loyalty/events/search', 'POST'] as const
}

export function usePostV2LoyaltyEventsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.events.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.loyalty.events.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.loyalty.events.search.post>[0]
      options?: Parameters<typeof client.v2.loyalty.events.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyEventsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.loyalty.events.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.loyalty.events.search.post>[0]
        options?: Parameters<typeof client.v2.loyalty.events.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.loyalty.events.search.post>[0]
            options?: Parameters<typeof client.v2.loyalty.events.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty.events.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LoyaltyProgramsKey() {
  return ['v2', '/v2/loyalty/programs'] as const
}

export function useGetV2LoyaltyPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.loyalty.programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2LoyaltyProgramsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LoyaltyPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.loyalty.programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2LoyaltyProgramsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LoyaltyProgramsProgramIdKey(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
) {
  return ['v2', '/v2/loyalty/programs/{program_id}', params] as const
}

export function useGetV2LoyaltyProgramsProgramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoyaltyProgramsProgramIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LoyaltyProgramsProgramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoyaltyProgramsProgramIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LoyaltyProgramsProgramIdCalculateKey() {
  return ['v2', '/v2/loyalty/programs/{program_id}/calculate', 'POST'] as const
}

export function usePostV2LoyaltyProgramsProgramIdCalculate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyProgramsProgramIdCalculateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty
          .programs(params)
          .calculate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LoyaltyRewardsKey() {
  return ['v2', '/v2/loyalty/rewards', 'POST'] as const
}

export function usePostV2LoyaltyRewards<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.rewards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.loyalty.rewards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.loyalty.rewards.post>[0]
      options?: Parameters<typeof client.v2.loyalty.rewards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyRewardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.loyalty.rewards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.loyalty.rewards.post>[0]
        options?: Parameters<typeof client.v2.loyalty.rewards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.loyalty.rewards.post>[0]
            options?: Parameters<typeof client.v2.loyalty.rewards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty.rewards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LoyaltyRewardsSearchKey() {
  return ['v2', '/v2/loyalty/rewards/search', 'POST'] as const
}

export function usePostV2LoyaltyRewardsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.loyalty.rewards.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.loyalty.rewards.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.loyalty.rewards.search.post>[0]
      options?: Parameters<typeof client.v2.loyalty.rewards.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyRewardsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.loyalty.rewards.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.loyalty.rewards.search.post>[0]
        options?: Parameters<typeof client.v2.loyalty.rewards.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.loyalty.rewards.search.post>[0]
            options?: Parameters<typeof client.v2.loyalty.rewards.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty.rewards.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LoyaltyRewardsRewardIdKey(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
) {
  return ['v2', '/v2/loyalty/rewards/{reward_id}', params] as const
}

export function useGetV2LoyaltyRewardsRewardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoyaltyRewardsRewardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.rewards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LoyaltyRewardsRewardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoyaltyRewardsRewardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.loyalty.rewards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2LoyaltyRewardsRewardIdKey() {
  return ['v2', '/v2/loyalty/rewards/{reward_id}', 'DELETE'] as const
}

export function useDeleteV2LoyaltyRewardsRewardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2LoyaltyRewardsRewardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty
          .rewards(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LoyaltyRewardsRewardIdRedeemKey() {
  return ['v2', '/v2/loyalty/rewards/{reward_id}/redeem', 'POST'] as const
}

export function usePostV2LoyaltyRewardsRewardIdRedeem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoyaltyRewardsRewardIdRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.loyalty
          .rewards(params)
          .redeem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2MerchantsKey(options?: Parameters<typeof client.v2.merchants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/merchants', keyArgs] as const
}

export function useGetV2Merchants<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.merchants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.merchants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MerchantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.merchants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Merchants<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.merchants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.merchants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MerchantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.merchants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2MerchantsMerchantIdKey(params: Parameters<typeof client.v2.merchants>[0]) {
  return ['v2', '/v2/merchants/{merchant_id}', params] as const
}

export function useGetV2MerchantsMerchantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.merchants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MerchantsMerchantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.merchants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2MerchantsMerchantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.merchants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2MerchantsMerchantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.merchants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2OrdersKey() {
  return ['v2', '/v2/orders', 'POST'] as const
}

export function usePostV2Orders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.orders.post>[0]
      options?: Parameters<typeof client.v2.orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.orders.post>[0]
        options?: Parameters<typeof client.v2.orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.orders.post>[0]
            options?: Parameters<typeof client.v2.orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OrdersBatchRetrieveKey() {
  return ['v2', '/v2/orders/batch-retrieve', 'POST'] as const
}

export function usePostV2OrdersBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.orders)['batch-retrieve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.orders)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OrdersBatchRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.orders)['batch-retrieve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[0]
        options?: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[0]
            options?: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.orders['batch-retrieve'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OrdersCalculateKey() {
  return ['v2', '/v2/orders/calculate', 'POST'] as const
}

export function usePostV2OrdersCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.calculate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.orders.calculate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.orders.calculate.post>[0]
      options?: Parameters<typeof client.v2.orders.calculate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OrdersCalculateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.orders.calculate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.orders.calculate.post>[0]
        options?: Parameters<typeof client.v2.orders.calculate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.orders.calculate.post>[0]
            options?: Parameters<typeof client.v2.orders.calculate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.orders.calculate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OrdersSearchKey() {
  return ['v2', '/v2/orders/search', 'POST'] as const
}

export function usePostV2OrdersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.orders.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.orders.search.post>[0]
      options?: Parameters<typeof client.v2.orders.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OrdersSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.orders.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.orders.search.post>[0]
        options?: Parameters<typeof client.v2.orders.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.orders.search.post>[0]
            options?: Parameters<typeof client.v2.orders.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.orders.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2OrdersOrderIdKey(params: Parameters<typeof client.v2.orders>[0]) {
  return ['v2', '/v2/orders/{order_id}', params] as const
}

export function useGetV2OrdersOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OrdersOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2OrdersOrderIdKey() {
  return ['v2', '/v2/orders/{order_id}', 'PUT'] as const
}

export function usePutV2OrdersOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.orders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.orders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2OrdersOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.orders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.orders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.orders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.orders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.orders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OrdersOrderIdPayKey() {
  return ['v2', '/v2/orders/{order_id}/pay', 'POST'] as const
}

export function usePostV2OrdersOrderIdPay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['pay']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['pay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OrdersOrderIdPayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.orders>['pay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.orders(params).pay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PaymentsKey(options?: Parameters<typeof client.v2.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments', keyArgs] as const
}

export function useGetV2Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentsKey() {
  return ['v2', '/v2/payments', 'POST'] as const
}

export function usePostV2Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.payments.post>[0]
      options?: Parameters<typeof client.v2.payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.payments.post>[0]
        options?: Parameters<typeof client.v2.payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.payments.post>[0]
            options?: Parameters<typeof client.v2.payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentsCancelKey() {
  return ['v2', '/v2/payments/cancel', 'POST'] as const
}

export function usePostV2PaymentsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.payments.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.payments.cancel.post>[0]
      options?: Parameters<typeof client.v2.payments.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.payments.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.payments.cancel.post>[0]
        options?: Parameters<typeof client.v2.payments.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.payments.cancel.post>[0]
            options?: Parameters<typeof client.v2.payments.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PaymentsPaymentIdKey(params: Parameters<typeof client.v2.payments>[0]) {
  return ['v2', '/v2/payments/{payment_id}', params] as const
}

export function useGetV2PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2PaymentsPaymentIdKey() {
  return ['v2', '/v2/payments/{payment_id}', 'PUT'] as const
}

export function usePutV2PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.payments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2PaymentsPaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.payments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.payments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentsPaymentIdCancelKey() {
  return ['v2', '/v2/payments/{payment_id}/cancel', 'POST'] as const
}

export function usePostV2PaymentsPaymentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsPaymentIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentsPaymentIdCompleteKey() {
  return ['v2', '/v2/payments/{payment_id}/complete', 'POST'] as const
}

export function usePostV2PaymentsPaymentIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['complete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsPaymentIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments>['complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .payments(params)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2RefundsKey(options?: Parameters<typeof client.v2.refunds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/refunds', keyArgs] as const
}

export function useGetV2Refunds<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.refunds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RefundsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Refunds<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.refunds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RefundsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.refunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2RefundsKey() {
  return ['v2', '/v2/refunds', 'POST'] as const
}

export function usePostV2Refunds<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.refunds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.refunds.post>[0]
      options?: Parameters<typeof client.v2.refunds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2RefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.refunds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.refunds.post>[0]
        options?: Parameters<typeof client.v2.refunds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.refunds.post>[0]
            options?: Parameters<typeof client.v2.refunds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.refunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2RefundsRefundIdKey(params: Parameters<typeof client.v2.refunds>[0]) {
  return ['v2', '/v2/refunds/{refund_id}', params] as const
}

export function useGetV2RefundsRefundId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.refunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.refunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RefundsRefundIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.refunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2RefundsRefundId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.refunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.refunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RefundsRefundIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.refunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2SitesKey() {
  return ['v2', '/v2/sites'] as const
}

export function useGetV2Sites<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SitesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Sites<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SitesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2SitesSiteIdSnippetKey(params: Parameters<typeof client.v2.sites>[0]) {
  return ['v2', '/v2/sites/{site_id}/snippet', params] as const
}

export function useGetV2SitesSiteIdSnippet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SitesSiteIdSnippetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.sites(params).snippet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SitesSiteIdSnippet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SitesSiteIdSnippetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.sites(params).snippet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SitesSiteIdSnippetKey() {
  return ['v2', '/v2/sites/{site_id}/snippet', 'POST'] as const
}

export function usePostV2SitesSiteIdSnippet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SitesSiteIdSnippetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.sites(params).snippet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2SitesSiteIdSnippetKey() {
  return ['v2', '/v2/sites/{site_id}/snippet', 'DELETE'] as const
}

export function useDeleteV2SitesSiteIdSnippet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2SitesSiteIdSnippetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.sites(params).snippet.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SubscriptionsKey() {
  return ['v2', '/v2/subscriptions', 'POST'] as const
}

export function usePostV2Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.subscriptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.subscriptions.post>[0]
      options?: Parameters<typeof client.v2.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.subscriptions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.subscriptions.post>[0]
        options?: Parameters<typeof client.v2.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.subscriptions.post>[0]
            options?: Parameters<typeof client.v2.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SubscriptionsSearchKey() {
  return ['v2', '/v2/subscriptions/search', 'POST'] as const
}

export function usePostV2SubscriptionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.subscriptions.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.subscriptions.search.post>[0]
      options?: Parameters<typeof client.v2.subscriptions.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SubscriptionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.subscriptions.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.subscriptions.search.post>[0]
        options?: Parameters<typeof client.v2.subscriptions.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.subscriptions.search.post>[0]
            options?: Parameters<typeof client.v2.subscriptions.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.subscriptions.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SubscriptionsSubscriptionIdKey(
  params: Parameters<typeof client.v2.subscriptions>[0],
) {
  return ['v2', '/v2/subscriptions/{subscription_id}', params] as const
}

export function useGetV2SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2SubscriptionsSubscriptionIdKey() {
  return ['v2', '/v2/subscriptions/{subscription_id}', 'PUT'] as const
}

export function usePutV2SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2SubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.subscriptions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SubscriptionsSubscriptionIdCancelKey() {
  return ['v2', '/v2/subscriptions/{subscription_id}/cancel', 'POST'] as const
}

export function usePostV2SubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SubscriptionsSubscriptionIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .subscriptions(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SubscriptionsSubscriptionIdEventsKey(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/subscriptions/{subscription_id}/events', params, keyArgs] as const
}

export function useGetV2SubscriptionsSubscriptionIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SubscriptionsSubscriptionIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.subscriptions(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SubscriptionsSubscriptionIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SubscriptionsSubscriptionIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.subscriptions(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SubscriptionsSubscriptionIdResumeKey() {
  return ['v2', '/v2/subscriptions/{subscription_id}/resume', 'POST'] as const
}

export function usePostV2SubscriptionsSubscriptionIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['resume']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SubscriptionsSubscriptionIdResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .subscriptions(params)
          .resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2TeamMembersKey() {
  return ['v2', '/v2/team-members', 'POST'] as const
}

export function usePostV2TeamMembers<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['team-members']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['team-members']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TeamMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['team-members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['team-members']['post']>[0]
        options?: Parameters<(typeof client.v2)['team-members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['team-members']['post']>[0]
            options?: Parameters<(typeof client.v2)['team-members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['team-members'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2TeamMembersBulkCreateKey() {
  return ['v2', '/v2/team-members/bulk-create', 'POST'] as const
}

export function usePostV2TeamMembersBulkCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TeamMembersBulkCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[0]
        options?: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[0]
            options?: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['team-members']['bulk-create'].post(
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

export function getPostV2TeamMembersBulkUpdateKey() {
  return ['v2', '/v2/team-members/bulk-update', 'POST'] as const
}

export function usePostV2TeamMembersBulkUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TeamMembersBulkUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[0]
        options?: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[0]
            options?: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['team-members']['bulk-update'].post(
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

export function getPostV2TeamMembersSearchKey() {
  return ['v2', '/v2/team-members/search', 'POST'] as const
}

export function usePostV2TeamMembersSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['team-members']['search']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TeamMembersSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['team-members']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['team-members']['search']['post']>[0]
        options?: Parameters<(typeof client.v2)['team-members']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['team-members']['search']['post']>[0]
            options?: Parameters<(typeof client.v2)['team-members']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['team-members'].search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2TeamMembersTeamMemberIdKey(
  params: Parameters<(typeof client.v2)['team-members']>[0],
) {
  return ['v2', '/v2/team-members/{team_member_id}', params] as const
}

export function useGetV2TeamMembersTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamMembersTeamMemberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['team-members'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TeamMembersTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamMembersTeamMemberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['team-members'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2TeamMembersTeamMemberIdKey() {
  return ['v2', '/v2/team-members/{team_member_id}', 'PUT'] as const
}

export function usePutV2TeamMembersTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2TeamMembersTeamMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['team-members'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2TeamMembersTeamMemberIdWageSettingKey(
  params: Parameters<(typeof client.v2)['team-members']>[0],
) {
  return ['v2', '/v2/team-members/{team_member_id}/wage-setting', params] as const
}

export function useGetV2TeamMembersTeamMemberIdWageSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamMembersTeamMemberIdWageSettingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['team-members'](params)['wage-setting'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TeamMembersTeamMemberIdWageSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamMembersTeamMemberIdWageSettingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['team-members'](params)['wage-setting'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2TeamMembersTeamMemberIdWageSettingKey() {
  return ['v2', '/v2/team-members/{team_member_id}/wage-setting', 'PUT'] as const
}

export function usePutV2TeamMembersTeamMemberIdWageSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2TeamMembersTeamMemberIdWageSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']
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
              ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['team-members'](params)['wage-setting'].put(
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

export function getPostV2TerminalsCheckoutsKey() {
  return ['v2', '/v2/terminals/checkouts', 'POST'] as const
}

export function usePostV2TerminalsCheckouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.checkouts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.terminals.checkouts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.terminals.checkouts.post>[0]
      options?: Parameters<typeof client.v2.terminals.checkouts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TerminalsCheckoutsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.terminals.checkouts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.terminals.checkouts.post>[0]
        options?: Parameters<typeof client.v2.terminals.checkouts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.terminals.checkouts.post>[0]
            options?: Parameters<typeof client.v2.terminals.checkouts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.terminals.checkouts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2TerminalsCheckoutsSearchKey() {
  return ['v2', '/v2/terminals/checkouts/search', 'POST'] as const
}

export function usePostV2TerminalsCheckoutsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.terminals.checkouts.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.terminals.checkouts.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.terminals.checkouts.search.post>[0]
      options?: Parameters<typeof client.v2.terminals.checkouts.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TerminalsCheckoutsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.terminals.checkouts.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.terminals.checkouts.search.post>[0]
        options?: Parameters<typeof client.v2.terminals.checkouts.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.terminals.checkouts.search.post>[0]
            options?: Parameters<typeof client.v2.terminals.checkouts.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.terminals.checkouts.search.post(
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

export function getGetV2TerminalsCheckoutsCheckoutIdKey(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
) {
  return ['v2', '/v2/terminals/checkouts/{checkout_id}', params] as const
}

export function useGetV2TerminalsCheckoutsCheckoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TerminalsCheckoutsCheckoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.terminals.checkouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TerminalsCheckoutsCheckoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TerminalsCheckoutsCheckoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.terminals.checkouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2TerminalsCheckoutsCheckoutIdCancelKey() {
  return ['v2', '/v2/terminals/checkouts/{checkout_id}/cancel', 'POST'] as const
}

export function usePostV2TerminalsCheckoutsCheckoutIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TerminalsCheckoutsCheckoutIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.terminals
          .checkouts(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2TerminalsRefundsKey() {
  return ['v2', '/v2/terminals/refunds', 'POST'] as const
}

export function usePostV2TerminalsRefunds<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.refunds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.terminals.refunds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.terminals.refunds.post>[0]
      options?: Parameters<typeof client.v2.terminals.refunds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TerminalsRefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.terminals.refunds.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.terminals.refunds.post>[0]
        options?: Parameters<typeof client.v2.terminals.refunds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.terminals.refunds.post>[0]
            options?: Parameters<typeof client.v2.terminals.refunds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.terminals.refunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2TerminalsRefundsSearchKey() {
  return ['v2', '/v2/terminals/refunds/search', 'POST'] as const
}

export function usePostV2TerminalsRefundsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.terminals.refunds.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.terminals.refunds.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.terminals.refunds.search.post>[0]
      options?: Parameters<typeof client.v2.terminals.refunds.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TerminalsRefundsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.terminals.refunds.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.terminals.refunds.search.post>[0]
        options?: Parameters<typeof client.v2.terminals.refunds.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.terminals.refunds.search.post>[0]
            options?: Parameters<typeof client.v2.terminals.refunds.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.terminals.refunds.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2TerminalsRefundsTerminalRefundIdKey(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
) {
  return ['v2', '/v2/terminals/refunds/{terminal_refund_id}', params] as const
}

export function useGetV2TerminalsRefundsTerminalRefundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TerminalsRefundsTerminalRefundIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.terminals.refunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TerminalsRefundsTerminalRefundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TerminalsRefundsTerminalRefundIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.terminals.refunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2TerminalsRefundsTerminalRefundIdCancelKey() {
  return ['v2', '/v2/terminals/refunds/{terminal_refund_id}/cancel', 'POST'] as const
}

export function usePostV2TerminalsRefundsTerminalRefundIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TerminalsRefundsTerminalRefundIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.terminals
          .refunds(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
