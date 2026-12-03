import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getGoKey() {
  return ['go'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getWhoisKey() {
  return ['whois'] as const
}

export function getPutAccountPasswordKey() {
  return ['account', '/account/password', 'PUT'] as const
}

export function usePutAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.password.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.password.put>[0]
      options?: Parameters<typeof client.account.password.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.password.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.password.put>[0]
        options?: Parameters<typeof client.account.password.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.password.put>[0]
            options?: Parameters<typeof client.account.password.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountPasswordKey() {
  return ['account', '/account/password', 'POST'] as const
}

export function usePostAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.password.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.password.post>[0]
      options?: Parameters<typeof client.account.password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.password.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.password.post>[0]
        options?: Parameters<typeof client.account.password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.password.post>[0]
            options?: Parameters<typeof client.account.password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountRegistrationKey() {
  return ['account', '/account/registration', 'PUT'] as const
}

export function usePutAccountRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registration.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.registration.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.registration.put>[0]
      options?: Parameters<typeof client.account.registration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.registration.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.registration.put>[0]
        options?: Parameters<typeof client.account.registration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.registration.put>[0]
            options?: Parameters<typeof client.account.registration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.registration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountRegistrationKey() {
  return ['account', '/account/registration', 'POST'] as const
}

export function usePostAccountRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.registration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.registration.post>[0]
      options?: Parameters<typeof client.account.registration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.registration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.registration.post>[0]
        options?: Parameters<typeof client.account.registration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.registration.post>[0]
            options?: Parameters<typeof client.account.registration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.registration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountVerificationKey() {
  return ['account', '/account/verification', 'POST'] as const
}

export function usePostAccountVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.verification.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.verification.post>[0]
      options?: Parameters<typeof client.account.verification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.verification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.verification.post>[0]
        options?: Parameters<typeof client.account.verification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.verification.post>[0]
            options?: Parameters<typeof client.account.verification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApikeysKey(options?: Parameters<typeof client.api.v1.apikeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apikeys', keyArgs] as const
}

export function useGetApiV1Apikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apikeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Apikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apikeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApikeysKey() {
  return ['api', '/api/v1/apikeys', 'POST'] as const
}

export function usePostApiV1Apikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.apikeys.post>[0]
      options?: Parameters<typeof client.api.v1.apikeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApikeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.apikeys.post>[0]
        options?: Parameters<typeof client.api.v1.apikeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.apikeys.post>[0]
            options?: Parameters<typeof client.api.v1.apikeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apikeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApikeysPrivilegesKey(
  options?: Parameters<typeof client.api.v1.apikeys.privileges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apikeys/privileges', keyArgs] as const
}

export function useGetApiV1ApikeysPrivileges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apikeys.privileges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysPrivilegesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys.privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApikeysPrivileges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apikeys.privileges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysPrivilegesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys.privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ApikeysKeyKey(params: Parameters<typeof client.api.v1.apikeys>[0]) {
  return ['api', '/api/v1/apikeys/{key}', params] as const
}

export function useGetApiV1ApikeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApikeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ApikeysKeyKey() {
  return ['api', '/api/v1/apikeys/{key}', 'PUT'] as const
}

export function usePutApiV1ApikeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ApikeysKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apikeys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApikeysKeyKey() {
  return ['api', '/api/v1/apikeys/{key}', 'DELETE'] as const
}

export function useDeleteApiV1ApikeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApikeysKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apikeys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApikeysKeyPrivilegesKey(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apikeys/{key}/privileges', params, keyArgs] as const
}

export function useGetApiV1ApikeysKeyPrivileges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKeyPrivilegesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys(params).privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApikeysKeyPrivileges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKeyPrivilegesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apikeys(params).privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApikeysKeyPrivilegesKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges', 'POST'] as const
}

export function usePostApiV1ApikeysKeyPrivileges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApikeysKeyPrivilegesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .apikeys(params)
          .privileges.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApikeysKeyPrivilegesKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges', 'DELETE'] as const
}

export function useDeleteApiV1ApikeysKeyPrivileges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApikeysKeyPrivilegesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .apikeys(params)
          .privileges.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApikeysKeyPrivilegesPrivilegeId4nsKey(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1ApikeysKeyPrivilegesPrivilegeId4ns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKeyPrivilegesPrivilegeId4nsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .apikeys(params)
          .privileges(params2)
          .id4ns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApikeysKeyPrivilegesPrivilegeId4ns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApikeysKeyPrivilegesPrivilegeId4nsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .apikeys(params)
          .privileges(params2)
          .id4ns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApikeysKeyPrivilegesPrivilegeId4nsKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns', 'POST'] as const
}

export function usePostApiV1ApikeysKeyPrivilegesPrivilegeId4ns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApikeysKeyPrivilegesPrivilegeId4nsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .apikeys(params)
          .privileges(params2)
          .id4ns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns', 'DELETE'] as const
}

export function useDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4ns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apikeys>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .apikeys(params)
          .privileges(params2)
          .id4ns.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BillingOrganizationIdKey(
  params: Parameters<typeof client.api.v1.billing>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.billing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/{organizationId}', params, keyArgs] as const
}

export function useGetApiV1BillingOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingOrganizationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingOrganizationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BillingOrganizationIdPositionsKey(
  params: Parameters<typeof client.api.v1.billing>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.billing>['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/{organizationId}/positions', params, keyArgs] as const
}

export function useGetApiV1BillingOrganizationIdPositions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing>['positions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingOrganizationIdPositionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing(params).positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingOrganizationIdPositions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing>['positions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingOrganizationIdPositionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing(params).positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChangelogOrganizationOrganizationIdIndexKey(
  params: Parameters<typeof client.api.v1.changelog.organization>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.changelog.organization>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/changelog/organization/{organizationId}/', params, keyArgs] as const
}

export function useGetApiV1ChangelogOrganizationOrganizationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.changelog.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.changelog.organization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChangelogOrganizationOrganizationIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.changelog
          .organization(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChangelogOrganizationOrganizationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.changelog.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.changelog.organization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChangelogOrganizationOrganizationIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.changelog
          .organization(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CollectionsKey() {
  return ['api', '/api/v1/collections', 'POST'] as const
}

export function usePostApiV1Collections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.collections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.collections.post>[0]
      options?: Parameters<typeof client.api.v1.collections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.collections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.collections.post>[0]
        options?: Parameters<typeof client.api.v1.collections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.collections.post>[0]
            options?: Parameters<typeof client.api.v1.collections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.collections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CollectionsId4nKey(
  params: Parameters<typeof client.api.v1.collections>[0],
) {
  return ['api', '/api/v1/collections/{id4n}', params] as const
}

export function useGetApiV1CollectionsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CollectionsId4nKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CollectionsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CollectionsId4nKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1CollectionsId4nKey() {
  return ['api', '/api/v1/collections/{id4n}', 'DELETE'] as const
}

export function useDeleteApiV1CollectionsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CollectionsId4nKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .collections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1CollectionsId4nKey() {
  return ['api', '/api/v1/collections/{id4n}', 'PATCH'] as const
}

export function usePatchApiV1CollectionsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1CollectionsId4nKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.collections(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CollectionsId4nElementsKey(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/collections/{id4n}/elements', params, keyArgs] as const
}

export function useGetApiV1CollectionsId4nElements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CollectionsId4nElementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.collections(params).elements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CollectionsId4nElements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CollectionsId4nElementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.collections(params).elements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CollectionsId4nElementsKey() {
  return ['api', '/api/v1/collections/{id4n}/elements', 'POST'] as const
}

export function usePostApiV1CollectionsId4nElements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CollectionsId4nElementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.collections>['elements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .collections(params)
          .elements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CollectionsId4nElementsKey() {
  return ['api', '/api/v1/collections/{id4n}/elements', 'DELETE'] as const
}

export function useDeleteApiV1CollectionsId4nElements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CollectionsId4nElementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.collections>['elements']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .collections(params)
          .elements.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CountriesKey(
  options?: Parameters<typeof client.api.v1.countries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/countries', keyArgs] as const
}

export function useGetApiV1Countries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CountriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Countries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CountriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DocumentsId4nKey(
  params: Parameters<typeof client.api.v1.documents>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/documents/{id4n}', params, keyArgs] as const
}

export function useGetApiV1DocumentsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DocumentsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DocumentsId4nOrganizationIdKey(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/documents/{id4n}/{organizationId}', params, params2, keyArgs] as const
}

export function useGetApiV1DocumentsId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nOrganizationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DocumentsId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nOrganizationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DocumentsId4nOrganizationIdKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}', 'PUT'] as const
}

export function usePutApiV1DocumentsId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DocumentsId4nOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DocumentsId4nOrganizationIdKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}', 'POST'] as const
}

export function usePostApiV1DocumentsId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DocumentsId4nOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DocumentsId4nOrganizationIdFileNameKey(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
) {
  return [
    'api',
    '/api/v1/documents/{id4n}/{organizationId}/{fileName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1DocumentsId4nOrganizationIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nOrganizationIdFileNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DocumentsId4nOrganizationIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nOrganizationIdFileNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1DocumentsId4nOrganizationIdFileNameKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}/{fileName}', 'DELETE'] as const
}

export function useDeleteApiV1DocumentsId4nOrganizationIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DocumentsId4nOrganizationIdFileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DocumentsId4nOrganizationIdFileNameMetadataKey(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
) {
  return [
    'api',
    '/api/v1/documents/{id4n}/{organizationId}/{fileName}/metadata',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1DocumentsId4nOrganizationIdFileNameMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nOrganizationIdFileNameMetadataKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)(params3)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DocumentsId4nOrganizationIdFileNameMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsId4nOrganizationIdFileNameMetadataKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)(params3)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1DocumentsId4nOrganizationIdFileNameMetadataKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}/{fileName}/metadata', 'PATCH'] as const
}

export function usePatchApiV1DocumentsId4nOrganizationIdFileNameMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1DocumentsId4nOrganizationIdFileNameMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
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
                ReturnType<ReturnType<typeof client.api.v1.documents>>
              >['metadata']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.documents>>
              >['metadata']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .documents(params)(params2)(params3)
          .metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1GuidsKey() {
  return ['api', '/api/v1/guids', 'POST'] as const
}

export function usePostApiV1Guids<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.guids.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.guids.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.guids.post>[0]
      options?: Parameters<typeof client.api.v1.guids.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GuidsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.guids.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.guids.post>[0]
        options?: Parameters<typeof client.api.v1.guids.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.guids.post>[0]
            options?: Parameters<typeof client.api.v1.guids.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.guids.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1GuidsWithoutCollectionKey(
  options: Parameters<typeof client.api.v1.guids.withoutCollection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/guids/withoutCollection', keyArgs] as const
}

export function useGetApiV1GuidsWithoutCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.guids.withoutCollection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GuidsWithoutCollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.guids.withoutCollection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GuidsWithoutCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.guids.withoutCollection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GuidsWithoutCollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.guids.withoutCollection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1GuidsId4nKey(
  params: Parameters<typeof client.api.v1.guids>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.guids>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/guids/{id4n}', params, keyArgs] as const
}

export function useGetApiV1GuidsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.guids>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.guids>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GuidsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.guids(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GuidsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.guids>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.guids>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GuidsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.guids(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1GuidsId4nKey() {
  return ['api', '/api/v1/guids/{id4n}', 'PATCH'] as const
}

export function usePatchApiV1GuidsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.guids>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1GuidsId4nKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.guids(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1HistoryId4nKey(
  params: Parameters<typeof client.api.v1.history>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.history>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history/{id4n}', params, keyArgs] as const
}

export function useGetApiV1HistoryId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.history>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1HistoryId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.history(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1HistoryId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.history>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1HistoryId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.history(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1HistoryId4nKey() {
  return ['api', '/api/v1/history/{id4n}', 'POST'] as const
}

export function usePostApiV1HistoryId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.history>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.history>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1HistoryId4nKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.history>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.history>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.history>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.history>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.history(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1HistoryId4nOrganizationIdKey(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history/{id4n}/{organizationId}', params, params2, keyArgs] as const
}

export function useGetApiV1HistoryId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1HistoryId4nOrganizationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.history(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1HistoryId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1HistoryId4nOrganizationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.history(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1HistoryId4nOrganizationIdSequenceIdKey(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0],
) {
  return [
    'api',
    '/api/v1/history/{id4n}/{organizationId}/{sequenceId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1HistoryId4nOrganizationIdSequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1HistoryId4nOrganizationIdSequenceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .history(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1HistoryId4nOrganizationIdSequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1HistoryId4nOrganizationIdSequenceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .history(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1HistoryId4nOrganizationIdSequenceIdKey() {
  return ['api', '/api/v1/history/{id4n}/{organizationId}/{sequenceId}', 'PATCH'] as const
}

export function usePatchApiV1HistoryId4nOrganizationIdSequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1HistoryId4nOrganizationIdSequenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .history(params)(params2)(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1HistoryId4nOrganizationIdSequenceIdVisibilityKey() {
  return ['api', '/api/v1/history/{id4n}/{organizationId}/{sequenceId}/visibility', 'PUT'] as const
}

export function usePutApiV1HistoryId4nOrganizationIdSequenceIdVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.history>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.history>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1HistoryId4nOrganizationIdSequenceIdVisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .history(params)(params2)(params3)
          .visibility.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1Id4nsId4nKey(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/id4ns/{id4n}', params, keyArgs] as const
}

export function useGetApiV1Id4nsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Id4nsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1Id4nsId4nAliasKey(params: Parameters<typeof client.api.v1.id4ns>[0]) {
  return ['api', '/api/v1/id4ns/{id4n}/alias', params] as const
}

export function useGetApiV1Id4nsId4nAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nAliasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).alias.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Id4nsId4nAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nAliasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).alias.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1Id4nsId4nAliasAliasTypeKey() {
  return ['api', '/api/v1/id4ns/{id4n}/alias/{aliasType}', 'POST'] as const
}

export function usePostApiV1Id4nsId4nAliasAliasType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1Id4nsId4nAliasAliasTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .id4ns(params)
          .alias(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1Id4nsId4nAliasAliasTypeKey() {
  return ['api', '/api/v1/id4ns/{id4n}/alias/{aliasType}', 'DELETE'] as const
}

export function useDeleteApiV1Id4nsId4nAliasAliasType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1Id4nsId4nAliasAliasTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .id4ns(params)
          .alias(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1Id4nsId4nCollectionsKey(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/id4ns/{id4n}/collections', params, keyArgs] as const
}

export function useGetApiV1Id4nsId4nCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Id4nsId4nCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1Id4nsId4nPropertiesKey(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/id4ns/{id4n}/properties', params, keyArgs] as const
}

export function useGetApiV1Id4nsId4nProperties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nPropertiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Id4nsId4nProperties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1Id4nsId4nPropertiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.id4ns(params).properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1Id4nsId4nPropertiesKey() {
  return ['api', '/api/v1/id4ns/{id4n}/properties', 'DELETE'] as const
}

export function useDeleteApiV1Id4nsId4nProperties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1Id4nsId4nPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .id4ns(params)
          .properties.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1Id4nsId4nPropertiesKey() {
  return ['api', '/api/v1/id4ns/{id4n}/properties', 'PATCH'] as const
}

export function usePatchApiV1Id4nsId4nProperties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.id4ns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1Id4nsId4nPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .id4ns(params)
          .properties.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ImportGs1Key() {
  return ['api', '/api/v1/import/gs1', 'POST'] as const
}

export function usePostApiV1ImportGs1<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import.gs1.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.import.gs1.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.import.gs1.post>[0]
      options?: Parameters<typeof client.api.v1.import.gs1.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ImportGs1Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.import.gs1.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.import.gs1.post>[0]
        options?: Parameters<typeof client.api.v1.import.gs1.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.import.gs1.post>[0]
            options?: Parameters<typeof client.api.v1.import.gs1.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.import.gs1.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1InfoKey() {
  return ['api', '/api/v1/info'] as const
}

export function useGetApiV1Info<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1InfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Info<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1InfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MicrostorageId4nOrganizationKey(
  params: Parameters<typeof client.api.v1.microstorage>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.microstorage>>[0],
) {
  return ['api', '/api/v1/microstorage/{id4n}/{organization}', params, params2] as const
}

export function useGetApiV1MicrostorageId4nOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.microstorage>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.microstorage>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MicrostorageId4nOrganizationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.microstorage(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MicrostorageId4nOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.microstorage>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.microstorage>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MicrostorageId4nOrganizationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.microstorage(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1MicrostorageId4nOrganizationKey() {
  return ['api', '/api/v1/microstorage/{id4n}/{organization}', 'PUT'] as const
}

export function usePutApiV1MicrostorageId4nOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.microstorage>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.microstorage>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1MicrostorageId4nOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .microstorage(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MultipleId4nsPropertiesKey(
  options: Parameters<typeof client.api.v1.multiple.id4ns.properties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/multiple/id4ns/properties', keyArgs] as const
}

export function useGetApiV1MultipleId4nsProperties<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.multiple.id4ns.properties.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MultipleId4nsPropertiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.multiple.id4ns.properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MultipleId4nsProperties<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.multiple.id4ns.properties.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MultipleId4nsPropertiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.multiple.id4ns.properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OrganizationsKey() {
  return ['api', '/api/v1/organizations', 'POST'] as const
}

export function usePostApiV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.organizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.organizations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.organizations.post>[0]
      options?: Parameters<typeof client.api.v1.organizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.organizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.organizations.post>[0]
        options?: Parameters<typeof client.api.v1.organizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.organizations.post>[0]
            options?: Parameters<typeof client.api.v1.organizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.organizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
) {
  return ['api', '/api/v1/organizations/{organizationId}', params] as const
}

export function useGetApiV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1OrganizationsOrganizationIdKey() {
  return ['api', '/api/v1/organizations/{organizationId}', 'PUT'] as const
}

export function usePutApiV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1OrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.organizations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1OrganizationsOrganizationIdKey() {
  return ['api', '/api/v1/organizations/{organizationId}', 'DELETE'] as const
}

export function useDeleteApiV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1OrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdAddressesBillingKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
) {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/billing', params] as const
}

export function useGetApiV1OrganizationsOrganizationIdAddressesBilling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdAddressesBillingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .addresses.billing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdAddressesBilling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdAddressesBillingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .addresses.billing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1OrganizationsOrganizationIdAddressesBillingKey() {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/billing', 'PUT'] as const
}

export function usePutApiV1OrganizationsOrganizationIdAddressesBilling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1OrganizationsOrganizationIdAddressesBillingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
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
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .addresses.billing.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1OrganizationsOrganizationIdAddressesBillingKey() {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/billing', 'DELETE'] as const
}

export function useDeleteApiV1OrganizationsOrganizationIdAddressesBilling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1OrganizationsOrganizationIdAddressesBillingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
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
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .addresses.billing.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdAddressesDefaultKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
) {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/default', params] as const
}

export function useGetApiV1OrganizationsOrganizationIdAddressesDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdAddressesDefaultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .addresses.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdAddressesDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdAddressesDefaultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .addresses.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1OrganizationsOrganizationIdAddressesDefaultKey() {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/default', 'PUT'] as const
}

export function usePutApiV1OrganizationsOrganizationIdAddressesDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1OrganizationsOrganizationIdAddressesDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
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
              ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .addresses.default.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdCollectionsKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/organizations/{organizationId}/collections', params, keyArgs] as const
}

export function useGetApiV1OrganizationsOrganizationIdCollections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdCollections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OrganizationsOrganizationIdLogoKey() {
  return ['api', '/api/v1/organizations/{organizationId}/logo', 'POST'] as const
}

export function usePostApiV1OrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OrganizationsOrganizationIdLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .logo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1OrganizationsOrganizationIdLogoKey() {
  return ['api', '/api/v1/organizations/{organizationId}/logo', 'DELETE'] as const
}

export function useDeleteApiV1OrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1OrganizationsOrganizationIdLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['logo']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .logo.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdMessagingKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
) {
  return ['api', '/api/v1/organizations/{organizationId}/messaging', params] as const
}

export function useGetApiV1OrganizationsOrganizationIdMessaging<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdMessagingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdMessaging<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdMessagingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1OrganizationsOrganizationIdMessagingKey() {
  return ['api', '/api/v1/organizations/{organizationId}/messaging', 'PATCH'] as const
}

export function usePatchApiV1OrganizationsOrganizationIdMessaging<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['messaging']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1OrganizationsOrganizationIdMessagingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['messaging']['patch']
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
              ReturnType<typeof client.api.v1.organizations>['messaging']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['messaging']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .messaging.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageKey() {
  return [
    'api',
    '/api/v1/organizations/{organizationId}/messaging/enqueueCustomMessage',
    'POST',
  ] as const
}

export function usePostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.organizations>['messaging']['enqueueCustomMessage']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.organizations
            >['messaging']['enqueueCustomMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.organizations
          >['messaging']['enqueueCustomMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.organizations
          >['messaging']['enqueueCustomMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.organizations
            >['messaging']['enqueueCustomMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.organizations
          >['messaging']['enqueueCustomMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.organizations
          >['messaging']['enqueueCustomMessage']['post']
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
                typeof client.api.v1.organizations
              >['messaging']['enqueueCustomMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.organizations
              >['messaging']['enqueueCustomMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .messaging.enqueueCustomMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdPartnerKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/organizations/{organizationId}/partner', params, keyArgs] as const
}

export function useGetApiV1OrganizationsOrganizationIdPartner<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdPartnerKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).partner.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdPartner<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdPartnerKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).partner.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1OrganizationsOrganizationIdPartnerKey() {
  return ['api', '/api/v1/organizations/{organizationId}/partner', 'PUT'] as const
}

export function usePutApiV1OrganizationsOrganizationIdPartner<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1OrganizationsOrganizationIdPartnerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['partner']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .partner.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1OrganizationsOrganizationIdPartnerKey() {
  return ['api', '/api/v1/organizations/{organizationId}/partner', 'DELETE'] as const
}

export function useDeleteApiV1OrganizationsOrganizationIdPartner<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1OrganizationsOrganizationIdPartnerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['partner']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .partner.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdPrivilegesKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
) {
  return ['api', '/api/v1/organizations/{organizationId}/privileges', params] as const
}

export function useGetApiV1OrganizationsOrganizationIdPrivileges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdPrivilegesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdPrivileges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdPrivilegesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .privileges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdRolesKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/organizations/{organizationId}/roles', params, keyArgs] as const
}

export function useGetApiV1OrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdUsersKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/organizations/{organizationId}/users', params, keyArgs] as const
}

export function useGetApiV1OrganizationsOrganizationIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.organizations(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OrganizationsOrganizationIdUsersInviteKey() {
  return ['api', '/api/v1/organizations/{organizationId}/users/invite', 'POST'] as const
}

export function usePostApiV1OrganizationsOrganizationIdUsersInvite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OrganizationsOrganizationIdUsersInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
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
              ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .users.invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OrganizationsOrganizationIdUsersUsernameRolesKey(
  params: Parameters<typeof client.api.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/organizations/{organizationId}/users/{username}/roles',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1OrganizationsOrganizationIdUsersUsernameRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdUsersUsernameRolesKey(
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
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .users(params2)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OrganizationsOrganizationIdUsersUsernameRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OrganizationsOrganizationIdUsersUsernameRolesKey(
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
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .users(params2)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OrganizationsOrganizationIdUsersUsernameRolesKey() {
  return ['api', '/api/v1/organizations/{organizationId}/users/{username}/roles', 'POST'] as const
}

export function usePostApiV1OrganizationsOrganizationIdUsersUsernameRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OrganizationsOrganizationIdUsersUsernameRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .users(params2)
          .roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1OrganizationsOrganizationIdUsersUsernameRolesKey() {
  return ['api', '/api/v1/organizations/{organizationId}/users/{username}/roles', 'DELETE'] as const
}

export function useDeleteApiV1OrganizationsOrganizationIdUsersUsernameRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1OrganizationsOrganizationIdUsersUsernameRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .organizations(params)
          .users(params2)
          .roles.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PublicDocumentsId4nKey(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.public.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/public/documents/{id4n}', params, keyArgs] as const
}

export function useGetApiV1PublicDocumentsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicDocumentsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PublicDocumentsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicDocumentsId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PublicDocumentsId4nOrganizationIdFileNameKey(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.public.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0],
) {
  return [
    'api',
    '/api/v1/public/documents/{id4n}/{organizationId}/{fileName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1PublicDocumentsId4nOrganizationIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.public.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicDocumentsId4nOrganizationIdFileNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public
          .documents(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PublicDocumentsId4nOrganizationIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.public.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicDocumentsId4nOrganizationIdFileNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public
          .documents(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataKey(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.public.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0],
) {
  return [
    'api',
    '/api/v1/public/documents/{id4n}/{organizationId}/{fileName}/metadata',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.public.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.public.documents>>
            >['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.public.documents>>
            >['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public
          .documents(params)(params2)(params3)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.documents>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.public.documents>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.public.documents>>
            >['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.public.documents>>
            >['metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public
          .documents(params)(params2)(params3)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PublicHistoryId4nKey(
  params: Parameters<typeof client.api.v1.public.history>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.public.history>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/public/history/{id4n}', params, keyArgs] as const
}

export function useGetApiV1PublicHistoryId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.history>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.history>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicHistoryId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.history(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PublicHistoryId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.history>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.history>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicHistoryId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.history(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PublicImageImageIDKey(
  params: Parameters<typeof client.api.v1.public.image>[0],
) {
  return ['api', '/api/v1/public/image/{imageID}', params] as const
}

export function useGetApiV1PublicImageImageID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.image>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.image>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicImageImageIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.image(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PublicImageImageID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.image>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.image>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicImageImageIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.image(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PublicOrganizationsOrganizationIdKey(
  params: Parameters<typeof client.api.v1.public.organizations>[0],
) {
  return ['api', '/api/v1/public/organizations/{organizationId}', params] as const
}

export function useGetApiV1PublicOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PublicOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.public.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PublicRoutesId4nKey(
  params: Parameters<typeof client.api.v1.public.routes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.public.routes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/public/routes/{id4n}', params, keyArgs] as const
}

export function useGetApiV1PublicRoutesId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.routes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.public.routes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicRoutesId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.routes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PublicRoutesId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.public.routes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.public.routes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PublicRoutesId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.public.routes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RolesKey(options?: Parameters<typeof client.api.v1.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/roles', keyArgs] as const
}

export function useGetApiV1Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RoutingfilesId4nKey(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/routingfiles/{id4n}', params, keyArgs] as const
}

export function useGetApiV1RoutingfilesId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RoutingfilesId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.routingfiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RoutingfilesId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RoutingfilesId4nKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.routingfiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1RoutingfilesId4nKey() {
  return ['api', '/api/v1/routingfiles/{id4n}', 'PUT'] as const
}

export function usePutApiV1RoutingfilesId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1RoutingfilesId4nKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.routingfiles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RoutingfilesId4nRouteTypeKey(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.routingfiles>['route']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/routingfiles/{id4n}/route/{type}', params, params2, keyArgs] as const
}

export function useGetApiV1RoutingfilesId4nRouteType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.routingfiles>['route']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RoutingfilesId4nRouteTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .routingfiles(params)
          .route(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RoutingfilesId4nRouteType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.routingfiles>['route']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RoutingfilesId4nRouteTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .routingfiles(params)
          .route(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RoutingfilesId4nRoutesTypeKey(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.routingfiles>['routes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/routingfiles/{id4n}/routes/{type}', params, params2, keyArgs] as const
}

export function useGetApiV1RoutingfilesId4nRoutesType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.routingfiles>['routes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RoutingfilesId4nRoutesTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .routingfiles(params)
          .routes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RoutingfilesId4nRoutesType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.routingfiles>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.routingfiles>['routes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RoutingfilesId4nRoutesTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .routingfiles(params)
          .routes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SearchGuidsKey(
  options: Parameters<typeof client.api.v1.search.guids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/guids', keyArgs] as const
}

export function useGetApiV1SearchGuids<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.guids.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.guids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.search.guids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchGuidsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.search.guids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search.guids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SearchGuids<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.guids.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.guids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.search.guids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchGuidsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.search.guids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search.guids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SearchGuidsAliasesTypesKey() {
  return ['api', '/api/v1/search/guids/aliases/types'] as const
}

export function useGetApiV1SearchGuidsAliasesTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.search.guids.aliases.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchGuidsAliasesTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search.guids.aliases.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SearchGuidsAliasesTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.search.guids.aliases.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchGuidsAliasesTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search.guids.aliases.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TransfersId4nReceiveInfoKey() {
  return ['api', '/api/v1/transfers/{id4n}/receiveInfo', 'PUT'] as const
}

export function usePutApiV1TransfersId4nReceiveInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TransfersId4nReceiveInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .transfers(params)
          .receiveInfo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TransfersId4nSendInfoKey(
  params: Parameters<typeof client.api.v1.transfers>[0],
) {
  return ['api', '/api/v1/transfers/{id4n}/sendInfo', params] as const
}

export function useGetApiV1TransfersId4nSendInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TransfersId4nSendInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.transfers(params).sendInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TransfersId4nSendInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TransfersId4nSendInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.transfers(params).sendInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TransfersId4nSendInfoKey() {
  return ['api', '/api/v1/transfers/{id4n}/sendInfo', 'PUT'] as const
}

export function usePutApiV1TransfersId4nSendInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TransfersId4nSendInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .transfers(params)
          .sendInfo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UserOrganizationsKey(
  options?: Parameters<typeof client.api.v1.user.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/user/organizations', keyArgs] as const
}

export function useGetApiV1UserOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.user.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UserOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.user.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UserOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.user.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UserOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.user.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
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

export function getGetApiV1UsersUsernameKey(params: Parameters<typeof client.api.v1.users>[0]) {
  return ['api', '/api/v1/users/{username}', params] as const
}

export function useGetApiV1UsersUsername<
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
        ? getGetApiV1UsersUsernameKey(params)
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

export function useImmutableGetApiV1UsersUsername<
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
        ? getGetApiV1UsersUsernameKey(params)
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

export function getGetGoGuidKey(params: Parameters<typeof client.go>[0]) {
  return ['go', '/go/{guid}', params] as const
}

export function useGetGoGuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.go>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.go>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.go>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.go>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGoGuidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.go>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.go(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoGuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.go>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.go>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.go>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.go>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGoGuidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.go>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.go(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoginKey() {
  return ['login', '/login', 'POST'] as const
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.login.post>[0]
        options?: Parameters<typeof client.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhoisId4nKey(params: Parameters<typeof client.whois>[0]) {
  return ['whois', '/whois/{id4n}', params] as const
}

export function useGetWhoisId4n<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.whois>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whois>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWhoisId4nKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whois(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhoisId4n<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.whois>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whois>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWhoisId4nKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whois(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
