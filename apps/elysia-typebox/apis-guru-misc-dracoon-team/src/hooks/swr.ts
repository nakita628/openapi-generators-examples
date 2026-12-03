import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4AuthLoginKey() {
  return ['v4', '/v4/auth/login', 'POST'] as const
}

export function usePostV4AuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.auth.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.auth.login.post>[0]
      options?: Parameters<typeof client.v4.auth.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4AuthLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.auth.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.auth.login.post>[0]
        options?: Parameters<typeof client.v4.auth.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.auth.login.post>[0]
            options?: Parameters<typeof client.v4.auth.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.auth.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4AuthOpenidLoginKey(
  options: Parameters<typeof client.v4.auth.openid.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/auth/openid/login', keyArgs] as const
}

export function useGetV4AuthOpenidLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.auth.openid.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AuthOpenidLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.auth.openid.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AuthOpenidLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.auth.openid.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AuthOpenidLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.auth.openid.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4AuthOpenidLoginKey() {
  return ['v4', '/v4/auth/openid/login', 'POST'] as const
}

export function usePostV4AuthOpenidLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.auth.openid.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.auth.openid.login.post>[0]
      options: Parameters<typeof client.v4.auth.openid.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4AuthOpenidLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.auth.openid.login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.auth.openid.login.post>[0]
        options: Parameters<typeof client.v4.auth.openid.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.auth.openid.login.post>[0]
            options: Parameters<typeof client.v4.auth.openid.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.auth.openid.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4AuthPingKey() {
  return ['v4', '/v4/auth/ping'] as const
}

export function useGetV4AuthPing<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.auth.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4AuthPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.auth.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AuthPing<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.auth.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4AuthPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.auth.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4AuthRecoverUsernameKey() {
  return ['v4', '/v4/auth/recover_username', 'POST'] as const
}

export function usePostV4AuthRecoverUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.recover_username.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.auth.recover_username.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.auth.recover_username.post>[0]
      options?: Parameters<typeof client.v4.auth.recover_username.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4AuthRecoverUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.auth.recover_username.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.auth.recover_username.post>[0]
        options?: Parameters<typeof client.v4.auth.recover_username.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.auth.recover_username.post>[0]
            options?: Parameters<typeof client.v4.auth.recover_username.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.auth.recover_username.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4AuthResetPasswordKey() {
  return ['v4', '/v4/auth/reset_password', 'POST'] as const
}

export function usePostV4AuthResetPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.reset_password.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.auth.reset_password.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.auth.reset_password.post>[0]
      options?: Parameters<typeof client.v4.auth.reset_password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4AuthResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.auth.reset_password.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.auth.reset_password.post>[0]
        options?: Parameters<typeof client.v4.auth.reset_password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.auth.reset_password.post>[0]
            options?: Parameters<typeof client.v4.auth.reset_password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.auth.reset_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4AuthResetPasswordTokenKey(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
) {
  return ['v4', '/v4/auth/reset_password/{token}', params] as const
}

export function useGetV4AuthResetPasswordToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AuthResetPasswordTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.auth.reset_password(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AuthResetPasswordToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AuthResetPasswordTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.auth.reset_password(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4AuthResetPasswordTokenKey() {
  return ['v4', '/v4/auth/reset_password/{token}', 'PUT'] as const
}

export function usePutV4AuthResetPasswordToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4AuthResetPasswordTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.auth
          .reset_password(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4ConfigInfoDefaultsKey() {
  return ['v4', '/v4/config/info/defaults'] as const
}

export function useGetV4ConfigInfoDefaults<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.defaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoDefaultsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoDefaults<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.defaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoDefaultsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoGeneralKey() {
  return ['v4', '/v4/config/info/general'] as const
}

export function useGetV4ConfigInfoGeneral<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.general.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.config.info.general.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.general.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoGeneralKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.general.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.general.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoGeneral<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.general.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.config.info.general.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.general.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoGeneralKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.general.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.general.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoInfrastructureKey() {
  return ['v4', '/v4/config/info/infrastructure'] as const
}

export function useGetV4ConfigInfoInfrastructure<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.infrastructure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoInfrastructureKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.infrastructure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoInfrastructure<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.infrastructure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoInfrastructureKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.infrastructure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoNotificationsChannelsKey() {
  return ['v4', '/v4/config/info/notifications/channels'] as const
}

export function useGetV4ConfigInfoNotificationsChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.notifications.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoNotificationsChannelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.config.info.notifications.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoNotificationsChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.notifications.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoNotificationsChannelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.config.info.notifications.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoPoliciesAlgorithmsKey() {
  return ['v4', '/v4/config/info/policies/algorithms'] as const
}

export function useGetV4ConfigInfoPoliciesAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.algorithms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesAlgorithmsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.policies.algorithms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoPoliciesAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.algorithms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesAlgorithmsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.policies.algorithms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoPoliciesClassificationsKey() {
  return ['v4', '/v4/config/info/policies/classifications'] as const
}

export function useGetV4ConfigInfoPoliciesClassifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.classifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesClassificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.config.info.policies.classifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoPoliciesClassifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.classifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesClassificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.config.info.policies.classifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoPoliciesGuestUsersKey() {
  return ['v4', '/v4/config/info/policies/guest_users'] as const
}

export function useGetV4ConfigInfoPoliciesGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.guest_users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesGuestUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.policies.guest_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoPoliciesGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.guest_users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesGuestUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.policies.guest_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoPoliciesPasswordsKey() {
  return ['v4', '/v4/config/info/policies/passwords'] as const
}

export function useGetV4ConfigInfoPoliciesPasswords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.passwords.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesPasswordsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.policies.passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoPoliciesPasswords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.policies.passwords.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoPoliciesPasswordsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.policies.passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoProductPackagesKey() {
  return ['v4', '/v4/config/info/product_packages'] as const
}

export function useGetV4ConfigInfoProductPackages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.product_packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoProductPackagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.product_packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoProductPackages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.product_packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoProductPackagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.product_packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoProductPackagesCurrentKey() {
  return ['v4', '/v4/config/info/product_packages/current'] as const
}

export function useGetV4ConfigInfoProductPackagesCurrent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.product_packages.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoProductPackagesCurrentKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.config.info.product_packages.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoProductPackagesCurrent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.product_packages.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ConfigInfoProductPackagesCurrentKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.config.info.product_packages.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigInfoS3TagsKey() {
  return ['v4', '/v4/config/info/s3_tags'] as const
}

export function useGetV4ConfigInfoS3Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.s3_tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4ConfigInfoS3TagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.s3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigInfoS3Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.info.s3_tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4ConfigInfoS3TagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.info.s3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ConfigSettingsKey() {
  return ['v4', '/v4/config/settings'] as const
}

export function useGetV4ConfigSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.config.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4ConfigSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.config.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ConfigSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.config.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.config.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4ConfigSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.config.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.config.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4ConfigSettingsKey() {
  return ['v4', '/v4/config/settings', 'PUT'] as const
}

export function usePutV4ConfigSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.config.settings.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.config.settings.put>[0]
      options?: Parameters<typeof client.v4.config.settings.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4ConfigSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.config.settings.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.config.settings.put>[0]
        options?: Parameters<typeof client.v4.config.settings.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.config.settings.put>[0]
            options?: Parameters<typeof client.v4.config.settings.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.config.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4DownloadsAvatarUserIdUuidKey(
  params: Parameters<typeof client.v4.downloads.avatar>[0],
  params2: Parameters<ReturnType<typeof client.v4.downloads.avatar>>[0],
) {
  return ['v4', '/v4/downloads/avatar/{user_id}/{uuid}', params, params2] as const
}

export function useGetV4DownloadsAvatarUserIdUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.avatar>[0],
  params2: Parameters<ReturnType<typeof client.v4.downloads.avatar>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DownloadsAvatarUserIdUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads.avatar(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4DownloadsAvatarUserIdUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.avatar>[0],
  params2: Parameters<ReturnType<typeof client.v4.downloads.avatar>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DownloadsAvatarUserIdUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads.avatar(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4DownloadsZipTokenKey(
  params: Parameters<typeof client.v4.downloads.zip>[0],
) {
  return ['v4', '/v4/downloads/zip/{token}', params] as const
}

export function useGetV4DownloadsZipToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.zip>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.downloads.zip>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DownloadsZipTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads.zip(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4DownloadsZipToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.zip>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.downloads.zip>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DownloadsZipTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads.zip(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4DownloadsTokenKey(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.downloads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/downloads/{token}', params, keyArgs] as const
}

export function useGetV4DownloadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DownloadsTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4DownloadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DownloadsTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadV4DownloadsTokenKey(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.downloads>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/downloads/{token}', params, keyArgs] as const
}

export function useHeadV4DownloadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.downloads>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV4DownloadsTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadV4DownloadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.downloads>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV4DownloadsTokenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.downloads(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4EventlogAuditsNodeInfoKey(
  options?: Parameters<typeof client.v4.eventlog.audits.node_info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/audits/node_info', keyArgs] as const
}

export function useGetV4EventlogAuditsNodeInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.audits.node_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogAuditsNodeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.audits.node_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4EventlogAuditsNodeInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.audits.node_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogAuditsNodeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.audits.node_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4EventlogAuditsNodesKey(
  options?: Parameters<typeof client.v4.eventlog.audits.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/audits/nodes', keyArgs] as const
}

export function useGetV4EventlogAuditsNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.audits.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogAuditsNodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.audits.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4EventlogAuditsNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.audits.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogAuditsNodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.audits.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4EventlogEventsKey(
  options?: Parameters<typeof client.v4.eventlog.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/events', keyArgs] as const
}

export function useGetV4EventlogEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4EventlogEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4EventlogOperationsKey(
  options?: Parameters<typeof client.v4.eventlog.operations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/operations', keyArgs] as const
}

export function useGetV4EventlogOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.operations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogOperationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4EventlogOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.eventlog.operations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4EventlogOperationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.eventlog.operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4GroupsKey(options?: Parameters<typeof client.v4.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/groups', keyArgs] as const
}

export function useGetV4Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4GroupsKey() {
  return ['v4', '/v4/groups', 'POST'] as const
}

export function usePostV4Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.groups.post>[0]
      options?: Parameters<typeof client.v4.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4GroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.groups.post>[0]
        options?: Parameters<typeof client.v4.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.groups.post>[0]
            options?: Parameters<typeof client.v4.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4GroupsGroupIdKey(params: Parameters<typeof client.v4.groups>[0]) {
  return ['v4', '/v4/groups/{group_id}', params] as const
}

export function useGetV4GroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4GroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4GroupsGroupIdKey() {
  return ['v4', '/v4/groups/{group_id}', 'PUT'] as const
}

export function usePutV4GroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4GroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4GroupsGroupIdKey() {
  return ['v4', '/v4/groups/{group_id}', 'DELETE'] as const
}

export function useDeleteV4GroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4GroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4GroupsGroupIdLastAdminRoomsKey(
  params: Parameters<typeof client.v4.groups>[0],
) {
  return ['v4', '/v4/groups/{group_id}/last_admin_rooms', params] as const
}

export function useGetV4GroupsGroupIdLastAdminRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdLastAdminRoomsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).last_admin_rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4GroupsGroupIdLastAdminRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdLastAdminRoomsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).last_admin_rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4GroupsGroupIdRolesKey(params: Parameters<typeof client.v4.groups>[0]) {
  return ['v4', '/v4/groups/{group_id}/roles', params] as const
}

export function useGetV4GroupsGroupIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4GroupsGroupIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4GroupsGroupIdRoomsKey(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['rooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/groups/{group_id}/rooms', params, keyArgs] as const
}

export function useGetV4GroupsGroupIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4GroupsGroupIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4GroupsGroupIdUsersKey(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/groups/{group_id}/users', params, keyArgs] as const
}

export function useGetV4GroupsGroupIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4GroupsGroupIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.groups>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4GroupsGroupIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.groups(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4GroupsGroupIdUsersKey() {
  return ['v4', '/v4/groups/{group_id}/users', 'POST'] as const
}

export function usePostV4GroupsGroupIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4GroupsGroupIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.groups(params).users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4GroupsGroupIdUsersKey() {
  return ['v4', '/v4/groups/{group_id}/users', 'DELETE'] as const
}

export function useDeleteV4GroupsGroupIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4GroupsGroupIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.groups(params).users.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4InternalTenantSubscriptionPlanKey() {
  return ['v4', '/v4/internal/tenant/subscription_plan'] as const
}

export function useGetV4InternalTenantSubscriptionPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.internal.tenant.subscription_plan.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4InternalTenantSubscriptionPlanKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.internal.tenant.subscription_plan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4InternalTenantSubscriptionPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.internal.tenant.subscription_plan.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4InternalTenantSubscriptionPlanKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.internal.tenant.subscription_plan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4InternalTenantSubscriptionPlanKey() {
  return ['v4', '/v4/internal/tenant/subscription_plan', 'PUT'] as const
}

export function usePutV4InternalTenantSubscriptionPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[0]
      options: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4InternalTenantSubscriptionPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[0]
        options: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[0]
            options: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.internal.tenant.subscription_plan.put(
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

export function getGetV4NodesKey(options?: Parameters<typeof client.v4.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes', keyArgs] as const
}

export function useGetV4Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4NodesKey() {
  return ['v4', '/v4/nodes', 'DELETE'] as const
}

export function useDeleteV4Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.delete>[0]
      options?: Parameters<typeof client.v4.nodes.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.delete>[0]
        options?: Parameters<typeof client.v4.nodes.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.delete>[0]
            options?: Parameters<typeof client.v4.nodes.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesCommentsCommentIdKey() {
  return ['v4', '/v4/nodes/comments/{comment_id}', 'PUT'] as const
}

export function usePutV4NodesCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.comments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NodesCommentsCommentIdKey() {
  return ['v4', '/v4/nodes/comments/{comment_id}', 'DELETE'] as const
}

export function useDeleteV4NodesCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.comments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NodesDeletedNodesKey() {
  return ['v4', '/v4/nodes/deleted_nodes', 'DELETE'] as const
}

export function useDeleteV4NodesDeletedNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[0]
      options?: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesDeletedNodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[0]
        options?: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[0]
            options?: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.deleted_nodes.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesDeletedNodesActionsRestoreKey() {
  return ['v4', '/v4/nodes/deleted_nodes/actions/restore', 'POST'] as const
}

export function usePostV4NodesDeletedNodesActionsRestore<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.actions.restore.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.actions.restore.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[0]
      options?: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesDeletedNodesActionsRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.actions.restore.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[0]
        options?: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[0]
            options?: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.deleted_nodes.actions.restore.post(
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

export function getGetV4NodesDeletedNodesDeletedNodeIdKey(
  params: Parameters<typeof client.v4.nodes.deleted_nodes>[0],
) {
  return ['v4', '/v4/nodes/deleted_nodes/{deleted_node_id}', params] as const
}

export function useGetV4NodesDeletedNodesDeletedNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.deleted_nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesDeletedNodesDeletedNodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.deleted_nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesDeletedNodesDeletedNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.deleted_nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesDeletedNodesDeletedNodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.deleted_nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesFavoritesKey() {
  return ['v4', '/v4/nodes/favorites', 'PUT'] as const
}

export function usePutV4NodesFavorites<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.favorites.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.favorites.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.favorites.put>[0]
      options?: Parameters<typeof client.v4.nodes.favorites.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesFavoritesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.favorites.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.favorites.put>[0]
        options?: Parameters<typeof client.v4.nodes.favorites.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.favorites.put>[0]
            options?: Parameters<typeof client.v4.nodes.favorites.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.favorites.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesFilesKey() {
  return ['v4', '/v4/nodes/files', 'PUT'] as const
}

export function usePutV4NodesFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.files.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.files.put>[0]
      options?: Parameters<typeof client.v4.nodes.files.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.files.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.files.put>[0]
        options?: Parameters<typeof client.v4.nodes.files.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.files.put>[0]
            options?: Parameters<typeof client.v4.nodes.files.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesFilesKeysKey() {
  return ['v4', '/v4/nodes/files/keys', 'POST'] as const
}

export function usePostV4NodesFilesKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.files.keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.files.keys.post>[0]
      options?: Parameters<typeof client.v4.nodes.files.keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesFilesKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.files.keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.files.keys.post>[0]
        options?: Parameters<typeof client.v4.nodes.files.keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.files.keys.post>[0]
            options?: Parameters<typeof client.v4.nodes.files.keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files.keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesFilesUploadsKey() {
  return ['v4', '/v4/nodes/files/uploads', 'POST'] as const
}

export function usePostV4NodesFilesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.uploads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.files.uploads.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.files.uploads.post>[0]
      options?: Parameters<typeof client.v4.nodes.files.uploads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesFilesUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.files.uploads.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.files.uploads.post>[0]
        options?: Parameters<typeof client.v4.nodes.files.uploads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.files.uploads.post>[0]
            options?: Parameters<typeof client.v4.nodes.files.uploads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files.uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesFilesUploadsUploadIdKey(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
) {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', params] as const
}

export function useGetV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesUploadsUploadIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.files.uploads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesUploadsUploadIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.files.uploads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesFilesUploadsUploadIdKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', 'PUT'] as const
}

export function usePutV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesFilesUploadsUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files
          .uploads(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesFilesUploadsUploadIdKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', 'POST'] as const
}

export function usePostV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesFilesUploadsUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files
          .uploads(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NodesFilesUploadsUploadIdKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', 'DELETE'] as const
}

export function useDeleteV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesFilesUploadsUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files
          .uploads(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesFilesUploadsUploadIdS3Key() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}/s3', 'PUT'] as const
}

export function usePutV4NodesFilesUploadsUploadIdS3<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesFilesUploadsUploadIdS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files
          .uploads(params)
          .s3.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesFilesUploadsUploadIdS3UrlsKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}/s3_urls', 'POST'] as const
}

export function usePostV4NodesFilesUploadsUploadIdS3Urls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesFilesUploadsUploadIdS3UrlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files
          .uploads(params)
          .s3_urls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesFilesVersionsReferenceIdKey(
  params: Parameters<typeof client.v4.nodes.files.versions>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files.versions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/versions/{reference_id}', params, keyArgs] as const
}

export function useGetV4NodesFilesVersionsReferenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesVersionsReferenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.files.versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesFilesVersionsReferenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesVersionsReferenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.files.versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesFilesFileIdKey() {
  return ['v4', '/v4/nodes/files/{file_id}', 'PUT'] as const
}

export function usePutV4NodesFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.files(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesFilesFileIdDataRoomFileKeyKey(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/{file_id}/data_room_file_key', params, keyArgs] as const
}

export function useGetV4NodesFilesFileIdDataRoomFileKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesFileIdDataRoomFileKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes
          .files(params)
          .data_room_file_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesFilesFileIdDataRoomFileKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesFileIdDataRoomFileKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes
          .files(params)
          .data_room_file_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4NodesFilesFileIdDataSpaceFileKeyKey(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/{file_id}/data_space_file_key', params, keyArgs] as const
}

export function useGetV4NodesFilesFileIdDataSpaceFileKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesFileIdDataSpaceFileKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes
          .files(params)
          .data_space_file_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesFilesFileIdDataSpaceFileKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesFileIdDataSpaceFileKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes
          .files(params)
          .data_space_file_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesFilesFileIdDownloadsKey() {
  return ['v4', '/v4/nodes/files/{file_id}/downloads', 'POST'] as const
}

export function usePostV4NodesFilesFileIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesFilesFileIdDownloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .files(params)
          .downloads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesFilesFileIdUserFileKeyKey(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/{file_id}/user_file_key', params, keyArgs] as const
}

export function useGetV4NodesFilesFileIdUserFileKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesFileIdUserFileKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.files(params).user_file_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesFilesFileIdUserFileKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesFilesFileIdUserFileKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.files(params).user_file_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesFoldersKey() {
  return ['v4', '/v4/nodes/folders', 'POST'] as const
}

export function usePostV4NodesFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.folders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.folders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.folders.post>[0]
      options?: Parameters<typeof client.v4.nodes.folders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.folders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.folders.post>[0]
        options?: Parameters<typeof client.v4.nodes.folders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.folders.post>[0]
            options?: Parameters<typeof client.v4.nodes.folders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesFoldersFolderIdKey() {
  return ['v4', '/v4/nodes/folders/{folder_id}', 'PUT'] as const
}

export function usePutV4NodesFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.folders>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.folders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.folders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.folders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesMissingFileKeysKey(
  options?: Parameters<typeof client.v4.nodes.missingFileKeys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/missingFileKeys', keyArgs] as const
}

export function useGetV4NodesMissingFileKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.nodes.missingFileKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesMissingFileKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.missingFileKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesMissingFileKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.nodes.missingFileKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesMissingFileKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.missingFileKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesRoomsKey() {
  return ['v4', '/v4/nodes/rooms', 'POST'] as const
}

export function usePostV4NodesRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.rooms.post>[0]
      options?: Parameters<typeof client.v4.nodes.rooms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.rooms.post>[0]
        options?: Parameters<typeof client.v4.nodes.rooms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.rooms.post>[0]
            options?: Parameters<typeof client.v4.nodes.rooms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.rooms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsPendingKey(
  options?: Parameters<typeof client.v4.nodes.rooms.pending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/pending', keyArgs] as const
}

export function useGetV4NodesRoomsPending<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.nodes.rooms.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsPendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsPending<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.nodes.rooms.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsPendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesRoomsPendingKey() {
  return ['v4', '/v4/nodes/rooms/pending', 'PUT'] as const
}

export function usePutV4NodesRoomsPending<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.rooms.pending.put>[0]
      options?: Parameters<typeof client.v4.nodes.rooms.pending.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsPendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.rooms.pending.put>[0]
        options?: Parameters<typeof client.v4.nodes.rooms.pending.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.rooms.pending.put>[0]
            options?: Parameters<typeof client.v4.nodes.rooms.pending.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.rooms.pending.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.rooms(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdConfigKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/config', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomIdConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdEncryptKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/encrypt', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomIdEncrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdEncryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .encrypt.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdEventsKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/events', params, keyArgs] as const
}

export function useGetV4NodesRoomsRoomIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdGroupsKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/groups', params, keyArgs] as const
}

export function useGetV4NodesRoomsRoomIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdGroupsKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/groups', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .groups.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NodesRoomsRoomIdGroupsKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/groups', 'DELETE'] as const
}

export function useDeleteV4NodesRoomsRoomIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesRoomsRoomIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .groups.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdGuestUsersKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/guest_users', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomIdGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdGuestUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .guest_users.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdKeypairKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/keypair', params, keyArgs] as const
}

export function useGetV4NodesRoomsRoomIdKeypair<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdKeypairKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdKeypair<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdKeypairKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesRoomsRoomIdKeypairKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypair', 'POST'] as const
}

export function usePostV4NodesRoomsRoomIdKeypair<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesRoomsRoomIdKeypairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .keypair.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NodesRoomsRoomIdKeypairKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypair', 'DELETE'] as const
}

export function useDeleteV4NodesRoomsRoomIdKeypair<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesRoomsRoomIdKeypairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .keypair.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdKeypairsKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
) {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypairs', params] as const
}

export function useGetV4NodesRoomsRoomIdKeypairs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdKeypairsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdKeypairs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdKeypairsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesRoomsRoomIdKeypairsKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypairs', 'POST'] as const
}

export function usePostV4NodesRoomsRoomIdKeypairs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesRoomsRoomIdKeypairsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .keypairs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdPoliciesKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
) {
  return ['v4', '/v4/nodes/rooms/{room_id}/policies', params] as const
}

export function useGetV4NodesRoomsRoomIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdPoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdPoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdPoliciesKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/policies', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .policies.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdS3TagsKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
) {
  return ['v4', '/v4/nodes/rooms/{room_id}/s3_tags', params] as const
}

export function useGetV4NodesRoomsRoomIdS3Tags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdS3TagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).s3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdS3Tags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdS3TagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).s3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesRoomsRoomIdS3TagsKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/s3_tags', 'POST'] as const
}

export function usePostV4NodesRoomsRoomIdS3Tags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesRoomsRoomIdS3TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .s3_tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdUsersKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/users', params, keyArgs] as const
}

export function useGetV4NodesRoomsRoomIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdUsersKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/users', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.rooms(params).users.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NodesRoomsRoomIdUsersKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/users', 'DELETE'] as const
}

export function useDeleteV4NodesRoomsRoomIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesRoomsRoomIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .users.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesRoomsRoomIdWebhooksKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/webhooks', params, keyArgs] as const
}

export function useGetV4NodesRoomsRoomIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesRoomsRoomIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesRoomsRoomIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.rooms(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4NodesRoomsRoomIdWebhooksKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/webhooks', 'PUT'] as const
}

export function usePutV4NodesRoomsRoomIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4NodesRoomsRoomIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes
          .rooms(params)
          .webhooks.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesSearchKey(options: Parameters<typeof client.v4.nodes.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/search', keyArgs] as const
}

export function useGetV4NodesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.nodes.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.nodes.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesZipKey() {
  return ['v4', '/v4/nodes/zip', 'POST'] as const
}

export function usePostV4NodesZip<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.zip.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.zip.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.zip.post>[0]
      options?: Parameters<typeof client.v4.nodes.zip.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesZipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.nodes.zip.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.zip.post>[0]
        options?: Parameters<typeof client.v4.nodes.zip.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.zip.post>[0]
            options?: Parameters<typeof client.v4.nodes.zip.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.zip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesZipDownloadKey() {
  return ['v4', '/v4/nodes/zip/download', 'POST'] as const
}

export function usePostV4NodesZipDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.zip.download.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.zip.download.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.nodes.zip.download.post>[0]
      options?: Parameters<typeof client.v4.nodes.zip.download.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesZipDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.nodes.zip.download.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.nodes.zip.download.post>[0]
        options?: Parameters<typeof client.v4.nodes.zip.download.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.nodes.zip.download.post>[0]
            options?: Parameters<typeof client.v4.nodes.zip.download.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes.zip.download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesNodeIdKey(params: Parameters<typeof client.v4.nodes>[0]) {
  return ['v4', '/v4/nodes/{node_id}', params] as const
}

export function useGetV4NodesNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4NodesNodeIdKey() {
  return ['v4', '/v4/nodes/{node_id}', 'DELETE'] as const
}

export function useDeleteV4NodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesNodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesNodeIdCommentsKey(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/{node_id}/comments', params, keyArgs] as const
}

export function useGetV4NodesNodeIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesNodeIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesNodeIdCommentsKey() {
  return ['v4', '/v4/nodes/{node_id}/comments', 'POST'] as const
}

export function usePostV4NodesNodeIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesNodeIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes(params).comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesNodeIdCopyToKey() {
  return ['v4', '/v4/nodes/{node_id}/copy_to', 'POST'] as const
}

export function usePostV4NodesNodeIdCopyTo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['copy_to']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['copy_to']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesNodeIdCopyToKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['copy_to']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes(params).copy_to.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesNodeIdDeletedNodesKey(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/{node_id}/deleted_nodes', params, keyArgs] as const
}

export function useGetV4NodesNodeIdDeletedNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdDeletedNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).deleted_nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesNodeIdDeletedNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdDeletedNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).deleted_nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4NodesNodeIdDeletedNodesKey() {
  return ['v4', '/v4/nodes/{node_id}/deleted_nodes', 'DELETE'] as const
}

export function useDeleteV4NodesNodeIdDeletedNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesNodeIdDeletedNodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .nodes(params)
          .deleted_nodes.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesNodeIdDeletedNodesVersionsKey(
  params: Parameters<typeof client.v4.nodes>[0],
  options: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/{node_id}/deleted_nodes/versions', params, keyArgs] as const
}

export function useGetV4NodesNodeIdDeletedNodesVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdDeletedNodesVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .nodes(params)
          .deleted_nodes.versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesNodeIdDeletedNodesVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdDeletedNodesVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .nodes(params)
          .deleted_nodes.versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NodesNodeIdFavoriteKey() {
  return ['v4', '/v4/nodes/{node_id}/favorite', 'POST'] as const
}

export function usePostV4NodesNodeIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesNodeIdFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes(params).favorite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NodesNodeIdFavoriteKey() {
  return ['v4', '/v4/nodes/{node_id}/favorite', 'DELETE'] as const
}

export function useDeleteV4NodesNodeIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4NodesNodeIdFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes(params).favorite.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NodesNodeIdMoveToKey() {
  return ['v4', '/v4/nodes/{node_id}/move_to', 'POST'] as const
}

export function usePostV4NodesNodeIdMoveTo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['move_to']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['move_to']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NodesNodeIdMoveToKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['move_to']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.nodes(params).move_to.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NodesNodeIdParentsKey(params: Parameters<typeof client.v4.nodes>[0]) {
  return ['v4', '/v4/nodes/{node_id}/parents', params] as const
}

export function useGetV4NodesNodeIdParents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['parents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdParentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).parents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NodesNodeIdParents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.nodes>['parents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NodesNodeIdParentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.nodes(params).parents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ProvisioningCustomersKey(
  options?: Parameters<typeof client.v4.provisioning.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/customers', keyArgs] as const
}

export function useGetV4ProvisioningCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.provisioning.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ProvisioningCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.provisioning.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4ProvisioningCustomersKey() {
  return ['v4', '/v4/provisioning/customers', 'POST'] as const
}

export function usePostV4ProvisioningCustomers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.customers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.customers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.provisioning.customers.post>[0]
      options?: Parameters<typeof client.v4.provisioning.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ProvisioningCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.customers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.provisioning.customers.post>[0]
        options?: Parameters<typeof client.v4.provisioning.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.provisioning.customers.post>[0]
            options?: Parameters<typeof client.v4.provisioning.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4ProvisioningCustomersCustomerIdKey(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/customers/{customer_id}', params, keyArgs] as const
}

export function useGetV4ProvisioningCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersCustomerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ProvisioningCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersCustomerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4ProvisioningCustomersCustomerIdKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}', 'PUT'] as const
}

export function usePutV4ProvisioningCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4ProvisioningCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4ProvisioningCustomersCustomerIdKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}', 'DELETE'] as const
}

export function useDeleteV4ProvisioningCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4ProvisioningCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4ProvisioningCustomersCustomerIdCustomerAttributesKey(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<
    ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/provisioning/customers/{customer_id}/customerAttributes',
    params,
    keyArgs,
  ] as const
}

export function useGetV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersCustomerIdCustomerAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .customerAttributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersCustomerIdCustomerAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .customerAttributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4ProvisioningCustomersCustomerIdCustomerAttributesKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}/customerAttributes', 'PUT'] as const
}

export function usePutV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4ProvisioningCustomersCustomerIdCustomerAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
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
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .customerAttributes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4ProvisioningCustomersCustomerIdCustomerAttributesKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}/customerAttributes', 'POST'] as const
}

export function usePostV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ProvisioningCustomersCustomerIdCustomerAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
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
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .customerAttributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyKey() {
  return [
    'v4',
    '/v4/provisioning/customers/{customer_id}/customerAttributes/{key}',
    'DELETE',
  ] as const
}

export function useDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  params2: Parameters<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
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
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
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
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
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
                ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .customerAttributes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4ProvisioningCustomersCustomerIdUsersKey(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/customers/{customer_id}/users', params, keyArgs] as const
}

export function useGetV4ProvisioningCustomersCustomerIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersCustomerIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ProvisioningCustomersCustomerIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningCustomersCustomerIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning
          .customers(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ProvisioningWebhooksKey(
  options?: Parameters<typeof client.v4.provisioning.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/webhooks', keyArgs] as const
}

export function useGetV4ProvisioningWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.provisioning.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ProvisioningWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.provisioning.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4ProvisioningWebhooksKey() {
  return ['v4', '/v4/provisioning/webhooks', 'POST'] as const
}

export function usePostV4ProvisioningWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.provisioning.webhooks.post>[0]
      options?: Parameters<typeof client.v4.provisioning.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ProvisioningWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.webhooks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.provisioning.webhooks.post>[0]
        options?: Parameters<typeof client.v4.provisioning.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.provisioning.webhooks.post>[0]
            options?: Parameters<typeof client.v4.provisioning.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4ProvisioningWebhooksEventTypesKey() {
  return ['v4', '/v4/provisioning/webhooks/event_types'] as const
}

export function useGetV4ProvisioningWebhooksEventTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.provisioning.webhooks.event_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningWebhooksEventTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.webhooks.event_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ProvisioningWebhooksEventTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.provisioning.webhooks.event_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningWebhooksEventTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.webhooks.event_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ProvisioningWebhooksWebhookIdKey(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
) {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}', params] as const
}

export function useGetV4ProvisioningWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ProvisioningWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ProvisioningWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.provisioning.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4ProvisioningWebhooksWebhookIdKey() {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}', 'PUT'] as const
}

export function usePutV4ProvisioningWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4ProvisioningWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .webhooks(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4ProvisioningWebhooksWebhookIdKey() {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteV4ProvisioningWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4ProvisioningWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .webhooks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4ProvisioningWebhooksWebhookIdResetLifetimeKey() {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}/reset_lifetime', 'POST'] as const
}

export function usePostV4ProvisioningWebhooksWebhookIdResetLifetime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4ProvisioningWebhooksWebhookIdResetLifetimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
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
              ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.provisioning
          .webhooks(params)
          .reset_lifetime.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4PublicSharesDownloadsAccessKeyKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
) {
  return ['v4', '/v4/public/shares/downloads/{access_key}', params] as const
}

export function useGetV4PublicSharesDownloadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesDownloadsAccessKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares.downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSharesDownloadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesDownloadsAccessKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares.downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4PublicSharesDownloadsAccessKeyKey() {
  return ['v4', '/v4/public/shares/downloads/{access_key}', 'POST'] as const
}

export function usePostV4PublicSharesDownloadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4PublicSharesDownloadsAccessKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.public.shares
          .downloads(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadV4PublicSharesDownloadsAccessKeyKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/shares/downloads/{access_key}', params, keyArgs] as const
}

export function useHeadV4PublicSharesDownloadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV4PublicSharesDownloadsAccessKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares.downloads(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadV4PublicSharesDownloadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV4PublicSharesDownloadsAccessKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares.downloads(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4PublicSharesDownloadsAccessKeyTokenKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/public/shares/downloads/{access_key}/{token}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV4PublicSharesDownloadsAccessKeyToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesDownloadsAccessKeyTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares
          .downloads(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSharesDownloadsAccessKeyToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesDownloadsAccessKeyTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares
          .downloads(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadV4PublicSharesDownloadsAccessKeyTokenKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/public/shares/downloads/{access_key}/{token}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useHeadV4PublicSharesDownloadsAccessKeyToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV4PublicSharesDownloadsAccessKeyTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares
          .downloads(params)(params2)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadV4PublicSharesDownloadsAccessKeyToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV4PublicSharesDownloadsAccessKeyTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares
          .downloads(params)(params2)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4PublicSharesUploadsAccessKeyKey(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
) {
  return ['v4', '/v4/public/shares/uploads/{access_key}', params] as const
}

export function useGetV4PublicSharesUploadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesUploadsAccessKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares.uploads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSharesUploadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesUploadsAccessKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares.uploads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4PublicSharesUploadsAccessKeyKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}', 'POST'] as const
}

export function usePostV4PublicSharesUploadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4PublicSharesUploadsAccessKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4PublicSharesUploadsAccessKeyUploadIdKey(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
) {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', params, params2] as const
}

export function useGetV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesUploadsAccessKeyUploadIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSharesUploadsAccessKeyUploadIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4PublicSharesUploadsAccessKeyUploadIdKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', 'PUT'] as const
}

export function usePutV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4PublicSharesUploadsAccessKeyUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']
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
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4PublicSharesUploadsAccessKeyUploadIdKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', 'POST'] as const
}

export function usePostV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4PublicSharesUploadsAccessKeyUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']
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
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4PublicSharesUploadsAccessKeyUploadIdKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', 'DELETE'] as const
}

export function useDeleteV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4PublicSharesUploadsAccessKeyUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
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
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4PublicSharesUploadsAccessKeyUploadIdS3Key() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}/s3', 'PUT'] as const
}

export function usePutV4PublicSharesUploadsAccessKeyUploadIdS3<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4PublicSharesUploadsAccessKeyUploadIdS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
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
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)(params2)
          .s3.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4PublicSharesUploadsAccessKeyUploadIdS3UrlsKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}/s3_urls', 'POST'] as const
}

export function usePostV4PublicSharesUploadsAccessKeyUploadIdS3Urls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4PublicSharesUploadsAccessKeyUploadIdS3UrlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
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
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.public.shares
          .uploads(params)(params2)
          .s3_urls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4PublicSoftwareThirdPartyDependenciesKey() {
  return ['v4', '/v4/public/software/third_party_dependencies'] as const
}

export function useGetV4PublicSoftwareThirdPartyDependencies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.software.third_party_dependencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSoftwareThirdPartyDependenciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.public.software.third_party_dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSoftwareThirdPartyDependencies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.software.third_party_dependencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSoftwareThirdPartyDependenciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.public.software.third_party_dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4PublicSoftwareVersionKey() {
  return ['v4', '/v4/public/software/version'] as const
}

export function useGetV4PublicSoftwareVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.software.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSoftwareVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.software.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSoftwareVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.software.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSoftwareVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.software.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4PublicSystemInfoKey(
  options?: Parameters<typeof client.v4.public.system.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/system/info', keyArgs] as const
}

export function useGetV4PublicSystemInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.system.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.public.system.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.system.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSystemInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.system.info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.system.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSystemInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.system.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.public.system.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.system.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSystemInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.system.info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.system.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4PublicSystemInfoAuthAdKey(
  options?: Parameters<typeof client.v4.public.system.info.auth.ad.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/system/info/auth/ad', keyArgs] as const
}

export function useGetV4PublicSystemInfoAuthAd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.system.info.auth.ad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSystemInfoAuthAdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.system.info.auth.ad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSystemInfoAuthAd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.system.info.auth.ad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSystemInfoAuthAdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.system.info.auth.ad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4PublicSystemInfoAuthOpenidKey(
  options?: Parameters<typeof client.v4.public.system.info.auth.openid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/system/info/auth/openid', keyArgs] as const
}

export function useGetV4PublicSystemInfoAuthOpenid<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.system.info.auth.openid.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSystemInfoAuthOpenidKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.system.info.auth.openid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicSystemInfoAuthOpenid<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.system.info.auth.openid.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4PublicSystemInfoAuthOpenidKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.system.info.auth.openid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4PublicTimeKey() {
  return ['v4', '/v4/public/time'] as const
}

export function useGetV4PublicTime<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.time.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4PublicTimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4PublicTime<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.time.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.public.time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4PublicTimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.public.time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ResourcesUserNotificationsScopesKey() {
  return ['v4', '/v4/resources/user/notifications/scopes'] as const
}

export function useGetV4ResourcesUserNotificationsScopes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.resources.user.notifications.scopes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ResourcesUserNotificationsScopesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.resources.user.notifications.scopes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ResourcesUserNotificationsScopes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.resources.user.notifications.scopes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ResourcesUserNotificationsScopesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.resources.user.notifications.scopes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4ResourcesUsersUserIdAvatarUuidKey(
  params: Parameters<typeof client.v4.resources.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.resources.users>['avatar']>[0],
) {
  return ['v4', '/v4/resources/users/{user_id}/avatar/{uuid}', params, params2] as const
}

export function useGetV4ResourcesUsersUserIdAvatarUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resources.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.resources.users>['avatar']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ResourcesUsersUserIdAvatarUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.resources
          .users(params)
          .avatar(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4ResourcesUsersUserIdAvatarUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resources.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.resources.users>['avatar']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4ResourcesUsersUserIdAvatarUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.resources
          .users(params)
          .avatar(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4RolesKey() {
  return ['v4', '/v4/roles'] as const
}

export function useGetV4Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4RolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4RolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4RolesRoleIdGroupsKey(
  params: Parameters<typeof client.v4.roles>[0],
  options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/roles/{role_id}/groups', params, keyArgs] as const
}

export function useGetV4RolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4RolesRoleIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.roles(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4RolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4RolesRoleIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.roles(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4RolesRoleIdGroupsKey() {
  return ['v4', '/v4/roles/{role_id}/groups', 'POST'] as const
}

export function usePostV4RolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4RolesRoleIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.roles(params).groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4RolesRoleIdGroupsKey() {
  return ['v4', '/v4/roles/{role_id}/groups', 'DELETE'] as const
}

export function useDeleteV4RolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4RolesRoleIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.roles(params).groups.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4RolesRoleIdUsersKey(
  params: Parameters<typeof client.v4.roles>[0],
  options?: Parameters<ReturnType<typeof client.v4.roles>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/roles/{role_id}/users', params, keyArgs] as const
}

export function useGetV4RolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.roles>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4RolesRoleIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.roles(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4RolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.roles>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4RolesRoleIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.roles(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4RolesRoleIdUsersKey() {
  return ['v4', '/v4/roles/{role_id}/users', 'POST'] as const
}

export function usePostV4RolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4RolesRoleIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.roles(params).users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4RolesRoleIdUsersKey() {
  return ['v4', '/v4/roles/{role_id}/users', 'DELETE'] as const
}

export function useDeleteV4RolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4RolesRoleIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.roles(params).users.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SettingsKey() {
  return ['v4', '/v4/settings'] as const
}

export function useGetV4Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4SettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4SettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SettingsKey() {
  return ['v4', '/v4/settings', 'PUT'] as const
}

export function usePutV4Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.settings.put>[0]
      options?: Parameters<typeof client.v4.settings.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.settings.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.settings.put>[0]
        options?: Parameters<typeof client.v4.settings.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.settings.put>[0]
            options?: Parameters<typeof client.v4.settings.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SettingsKeypairKey(
  options?: Parameters<typeof client.v4.settings.keypair.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/settings/keypair', keyArgs] as const
}

export function useGetV4SettingsKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.keypair.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsKeypairKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SettingsKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.keypair.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsKeypairKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SettingsKeypairKey() {
  return ['v4', '/v4/settings/keypair', 'POST'] as const
}

export function usePostV4SettingsKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.settings.keypair.post>[0]
      options?: Parameters<typeof client.v4.settings.keypair.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SettingsKeypairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.settings.keypair.post>[0]
        options?: Parameters<typeof client.v4.settings.keypair.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.settings.keypair.post>[0]
            options?: Parameters<typeof client.v4.settings.keypair.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings.keypair.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SettingsKeypairKey() {
  return ['v4', '/v4/settings/keypair', 'DELETE'] as const
}

export function useDeleteV4SettingsKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.settings.keypair.delete>[0]
      options?: Parameters<typeof client.v4.settings.keypair.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SettingsKeypairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.keypair.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.settings.keypair.delete>[0]
        options?: Parameters<typeof client.v4.settings.keypair.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.settings.keypair.delete>[0]
            options?: Parameters<typeof client.v4.settings.keypair.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings.keypair.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SettingsKeypairsKey() {
  return ['v4', '/v4/settings/keypairs'] as const
}

export function useGetV4SettingsKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.keypairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4SettingsKeypairsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SettingsKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.keypairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4SettingsKeypairsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SettingsKeypairsKey() {
  return ['v4', '/v4/settings/keypairs', 'POST'] as const
}

export function usePostV4SettingsKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypairs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.settings.keypairs.post>[0]
      options?: Parameters<typeof client.v4.settings.keypairs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SettingsKeypairsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.keypairs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.settings.keypairs.post>[0]
        options?: Parameters<typeof client.v4.settings.keypairs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.settings.keypairs.post>[0]
            options?: Parameters<typeof client.v4.settings.keypairs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings.keypairs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SettingsNotificationsChannelsKey() {
  return ['v4', '/v4/settings/notifications/channels'] as const
}

export function useGetV4SettingsNotificationsChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.notifications.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsNotificationsChannelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.notifications.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SettingsNotificationsChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.notifications.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsNotificationsChannelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.notifications.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SettingsNotificationsChannelsKey() {
  return ['v4', '/v4/settings/notifications/channels', 'PUT'] as const
}

export function usePutV4SettingsNotificationsChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.notifications.channels.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.settings.notifications.channels.put>[0]
      options?: Parameters<typeof client.v4.settings.notifications.channels.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SettingsNotificationsChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.notifications.channels.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.settings.notifications.channels.put>[0]
        options?: Parameters<typeof client.v4.settings.notifications.channels.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.settings.notifications.channels.put>[0]
            options?: Parameters<typeof client.v4.settings.notifications.channels.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings.notifications.channels.put(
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

export function getGetV4SettingsWebhooksKey(
  options?: Parameters<typeof client.v4.settings.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/settings/webhooks', keyArgs] as const
}

export function useGetV4SettingsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SettingsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SettingsWebhooksKey() {
  return ['v4', '/v4/settings/webhooks', 'POST'] as const
}

export function usePostV4SettingsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.settings.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.settings.webhooks.post>[0]
      options?: Parameters<typeof client.v4.settings.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SettingsWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.webhooks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.settings.webhooks.post>[0]
        options?: Parameters<typeof client.v4.settings.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.settings.webhooks.post>[0]
            options?: Parameters<typeof client.v4.settings.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SettingsWebhooksEventTypesKey() {
  return ['v4', '/v4/settings/webhooks/event_types'] as const
}

export function useGetV4SettingsWebhooksEventTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.webhooks.event_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsWebhooksEventTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.webhooks.event_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SettingsWebhooksEventTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.settings.webhooks.event_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsWebhooksEventTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.webhooks.event_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4SettingsWebhooksWebhookIdKey(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
) {
  return ['v4', '/v4/settings/webhooks/{webhook_id}', params] as const
}

export function useGetV4SettingsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SettingsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SettingsWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.settings.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SettingsWebhooksWebhookIdKey() {
  return ['v4', '/v4/settings/webhooks/{webhook_id}', 'PUT'] as const
}

export function usePutV4SettingsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SettingsWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SettingsWebhooksWebhookIdKey() {
  return ['v4', '/v4/settings/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteV4SettingsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SettingsWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings
          .webhooks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SettingsWebhooksWebhookIdResetLifetimeKey() {
  return ['v4', '/v4/settings/webhooks/{webhook_id}/reset_lifetime', 'POST'] as const
}

export function usePostV4SettingsWebhooksWebhookIdResetLifetime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SettingsWebhooksWebhookIdResetLifetimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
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
              ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.settings
          .webhooks(params)
          .reset_lifetime.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SharesDownloadsKey(
  options?: Parameters<typeof client.v4.shares.downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/shares/downloads', keyArgs] as const
}

export function useGetV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.shares.downloads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesDownloadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.downloads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.shares.downloads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesDownloadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.downloads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SharesDownloadsKey() {
  return ['v4', '/v4/shares/downloads', 'PUT'] as const
}

export function usePutV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.shares.downloads.put>[0]
      options?: Parameters<typeof client.v4.shares.downloads.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SharesDownloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.shares.downloads.put>[0]
        options?: Parameters<typeof client.v4.shares.downloads.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.shares.downloads.put>[0]
            options?: Parameters<typeof client.v4.shares.downloads.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.downloads.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SharesDownloadsKey() {
  return ['v4', '/v4/shares/downloads', 'POST'] as const
}

export function usePostV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.shares.downloads.post>[0]
      options?: Parameters<typeof client.v4.shares.downloads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SharesDownloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.shares.downloads.post>[0]
        options?: Parameters<typeof client.v4.shares.downloads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.shares.downloads.post>[0]
            options?: Parameters<typeof client.v4.shares.downloads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.downloads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SharesDownloadsKey() {
  return ['v4', '/v4/shares/downloads', 'DELETE'] as const
}

export function useDeleteV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.shares.downloads.delete>[0]
      options?: Parameters<typeof client.v4.shares.downloads.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SharesDownloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.shares.downloads.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.shares.downloads.delete>[0]
        options?: Parameters<typeof client.v4.shares.downloads.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.shares.downloads.delete>[0]
            options?: Parameters<typeof client.v4.shares.downloads.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.downloads.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SharesDownloadsShareIdKey(
  params: Parameters<typeof client.v4.shares.downloads>[0],
) {
  return ['v4', '/v4/shares/downloads/{share_id}', params] as const
}

export function useGetV4SharesDownloadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesDownloadsShareIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SharesDownloadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesDownloadsShareIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SharesDownloadsShareIdKey() {
  return ['v4', '/v4/shares/downloads/{share_id}', 'PUT'] as const
}

export function usePutV4SharesDownloadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SharesDownloadsShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.downloads(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SharesDownloadsShareIdKey() {
  return ['v4', '/v4/shares/downloads/{share_id}', 'DELETE'] as const
}

export function useDeleteV4SharesDownloadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SharesDownloadsShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares
          .downloads(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SharesDownloadsShareIdEmailKey() {
  return ['v4', '/v4/shares/downloads/{share_id}/email', 'POST'] as const
}

export function usePostV4SharesDownloadsShareIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['email']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SharesDownloadsShareIdEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares
          .downloads(params)
          .email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SharesDownloadsShareIdQrKey(
  params: Parameters<typeof client.v4.shares.downloads>[0],
) {
  return ['v4', '/v4/shares/downloads/{share_id}/qr', params] as const
}

export function useGetV4SharesDownloadsShareIdQr<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesDownloadsShareIdQrKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.downloads(params).qr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SharesDownloadsShareIdQr<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesDownloadsShareIdQrKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.downloads(params).qr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4SharesUploadsKey(
  options?: Parameters<typeof client.v4.shares.uploads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/shares/uploads', keyArgs] as const
}

export function useGetV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.shares.uploads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesUploadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.shares.uploads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesUploadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SharesUploadsKey() {
  return ['v4', '/v4/shares/uploads', 'PUT'] as const
}

export function usePutV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.shares.uploads.put>[0]
      options?: Parameters<typeof client.v4.shares.uploads.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SharesUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.shares.uploads.put>[0]
        options?: Parameters<typeof client.v4.shares.uploads.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.shares.uploads.put>[0]
            options?: Parameters<typeof client.v4.shares.uploads.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.uploads.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SharesUploadsKey() {
  return ['v4', '/v4/shares/uploads', 'POST'] as const
}

export function usePostV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.shares.uploads.post>[0]
      options?: Parameters<typeof client.v4.shares.uploads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SharesUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.shares.uploads.post>[0]
        options?: Parameters<typeof client.v4.shares.uploads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.shares.uploads.post>[0]
            options?: Parameters<typeof client.v4.shares.uploads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SharesUploadsKey() {
  return ['v4', '/v4/shares/uploads', 'DELETE'] as const
}

export function useDeleteV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.shares.uploads.delete>[0]
      options?: Parameters<typeof client.v4.shares.uploads.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SharesUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.shares.uploads.delete>[0]
        options?: Parameters<typeof client.v4.shares.uploads.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.shares.uploads.delete>[0]
            options?: Parameters<typeof client.v4.shares.uploads.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.uploads.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SharesUploadsShareIdKey(
  params: Parameters<typeof client.v4.shares.uploads>[0],
) {
  return ['v4', '/v4/shares/uploads/{share_id}', params] as const
}

export function useGetV4SharesUploadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesUploadsShareIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.uploads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SharesUploadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesUploadsShareIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.uploads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SharesUploadsShareIdKey() {
  return ['v4', '/v4/shares/uploads/{share_id}', 'PUT'] as const
}

export function usePutV4SharesUploadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SharesUploadsShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.uploads(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SharesUploadsShareIdKey() {
  return ['v4', '/v4/shares/uploads/{share_id}', 'DELETE'] as const
}

export function useDeleteV4SharesUploadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SharesUploadsShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares.uploads(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SharesUploadsShareIdEmailKey() {
  return ['v4', '/v4/shares/uploads/{share_id}/email', 'POST'] as const
}

export function usePostV4SharesUploadsShareIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['email']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SharesUploadsShareIdEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.shares
          .uploads(params)
          .email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SharesUploadsShareIdQrKey(
  params: Parameters<typeof client.v4.shares.uploads>[0],
) {
  return ['v4', '/v4/shares/uploads/{share_id}/qr', params] as const
}

export function useGetV4SharesUploadsShareIdQr<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesUploadsShareIdQrKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.uploads(params).qr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SharesUploadsShareIdQr<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SharesUploadsShareIdQrKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.shares.uploads(params).qr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SystemConfigActionsTestAdKey() {
  return ['v4', '/v4/system/config/actions/test/ad', 'POST'] as const
}

export function usePostV4SystemConfigActionsTestAd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.actions.test.ad.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.actions.test.ad.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.actions.test.ad.post>[0]
      options?: Parameters<typeof client.v4.system.config.actions.test.ad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigActionsTestAdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.actions.test.ad.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.actions.test.ad.post>[0]
        options?: Parameters<typeof client.v4.system.config.actions.test.ad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.actions.test.ad.post>[0]
            options?: Parameters<typeof client.v4.system.config.actions.test.ad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.actions.test.ad.post(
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

export function getPostV4SystemConfigActionsTestRadiusKey() {
  return ['v4', '/v4/system/config/actions/test/radius', 'POST'] as const
}

export function usePostV4SystemConfigActionsTestRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.actions.test.radius.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.actions.test.radius.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[0]
      options?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigActionsTestRadiusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.actions.test.radius.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[0]
        options?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[0]
            options?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.actions.test.radius.post(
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

export function getGetV4SystemConfigAuthAdsKey() {
  return ['v4', '/v4/system/config/auth/ads'] as const
}

export function useGetV4SystemConfigAuthAds<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.auth.ads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthAdsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.ads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigAuthAds<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.auth.ads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthAdsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.ads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SystemConfigAuthAdsKey() {
  return ['v4', '/v4/system/config/auth/ads', 'POST'] as const
}

export function usePostV4SystemConfigAuthAds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.ads.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.ads.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.auth.ads.post>[0]
      options?: Parameters<typeof client.v4.system.config.auth.ads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigAuthAdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.ads.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.auth.ads.post>[0]
        options?: Parameters<typeof client.v4.system.config.auth.ads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.auth.ads.post>[0]
            options?: Parameters<typeof client.v4.system.config.auth.ads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth.ads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SystemConfigAuthAdsAdIdKey(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
) {
  return ['v4', '/v4/system/config/auth/ads/{ad_id}', params] as const
}

export function useGetV4SystemConfigAuthAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthAdsAdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.ads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigAuthAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthAdsAdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.ads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigAuthAdsAdIdKey() {
  return ['v4', '/v4/system/config/auth/ads/{ad_id}', 'PUT'] as const
}

export function usePutV4SystemConfigAuthAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigAuthAdsAdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth
          .ads(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SystemConfigAuthAdsAdIdKey() {
  return ['v4', '/v4/system/config/auth/ads/{ad_id}', 'DELETE'] as const
}

export function useDeleteV4SystemConfigAuthAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SystemConfigAuthAdsAdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth
          .ads(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SystemConfigAuthOpenidIdpsKey() {
  return ['v4', '/v4/system/config/auth/openid/idps'] as const
}

export function useGetV4SystemConfigAuthOpenidIdps<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.auth.openid.idps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthOpenidIdpsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.openid.idps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigAuthOpenidIdps<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.auth.openid.idps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthOpenidIdpsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.openid.idps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SystemConfigAuthOpenidIdpsKey() {
  return ['v4', '/v4/system/config/auth/openid/idps', 'POST'] as const
}

export function usePostV4SystemConfigAuthOpenidIdps<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[0]
      options?: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigAuthOpenidIdpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[0]
        options?: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[0]
            options?: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth.openid.idps.post(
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

export function getGetV4SystemConfigAuthOpenidIdpsIdpIdKey(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
) {
  return ['v4', '/v4/system/config/auth/openid/idps/{idp_id}', params] as const
}

export function useGetV4SystemConfigAuthOpenidIdpsIdpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthOpenidIdpsIdpIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.openid
          .idps(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigAuthOpenidIdpsIdpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthOpenidIdpsIdpIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.openid
          .idps(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigAuthOpenidIdpsIdpIdKey() {
  return ['v4', '/v4/system/config/auth/openid/idps/{idp_id}', 'PUT'] as const
}

export function usePutV4SystemConfigAuthOpenidIdpsIdpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigAuthOpenidIdpsIdpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth.openid
          .idps(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SystemConfigAuthOpenidIdpsIdpIdKey() {
  return ['v4', '/v4/system/config/auth/openid/idps/{idp_id}', 'DELETE'] as const
}

export function useDeleteV4SystemConfigAuthOpenidIdpsIdpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SystemConfigAuthOpenidIdpsIdpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']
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
              ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth.openid
          .idps(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SystemConfigAuthRadiusKey() {
  return ['v4', '/v4/system/config/auth/radius'] as const
}

export function useGetV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.auth.radius.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthRadiusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.radius.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.auth.radius.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigAuthRadiusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.auth.radius.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigAuthRadiusKey() {
  return ['v4', '/v4/system/config/auth/radius', 'PUT'] as const
}

export function usePutV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.auth.radius.put>[0]
      options?: Parameters<typeof client.v4.system.config.auth.radius.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigAuthRadiusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.radius.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.auth.radius.put>[0]
        options?: Parameters<typeof client.v4.system.config.auth.radius.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.auth.radius.put>[0]
            options?: Parameters<typeof client.v4.system.config.auth.radius.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth.radius.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SystemConfigAuthRadiusKey() {
  return ['v4', '/v4/system/config/auth/radius', 'POST'] as const
}

export function usePostV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.auth.radius.post>[0]
      options?: Parameters<typeof client.v4.system.config.auth.radius.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigAuthRadiusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.radius.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.auth.radius.post>[0]
        options?: Parameters<typeof client.v4.system.config.auth.radius.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.auth.radius.post>[0]
            options?: Parameters<typeof client.v4.system.config.auth.radius.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth.radius.post(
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

export function getDeleteV4SystemConfigAuthRadiusKey() {
  return ['v4', '/v4/system/config/auth/radius', 'DELETE'] as const
}

export function useDeleteV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.system.config.auth.radius.delete>[0]
      options?: Parameters<typeof client.v4.system.config.auth.radius.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SystemConfigAuthRadiusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.auth.radius.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.system.config.auth.radius.delete>[0]
        options?: Parameters<typeof client.v4.system.config.auth.radius.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.system.config.auth.radius.delete>[0]
            options?: Parameters<typeof client.v4.system.config.auth.radius.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.auth.radius.delete(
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

export function getGetV4SystemConfigOauthClientsKey(
  options?: Parameters<typeof client.v4.system.config.oauth.clients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/system/config/oauth/clients', keyArgs] as const
}

export function useGetV4SystemConfigOauthClients<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.oauth.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigOauthClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.oauth.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigOauthClients<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.oauth.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigOauthClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.oauth.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SystemConfigOauthClientsKey() {
  return ['v4', '/v4/system/config/oauth/clients', 'POST'] as const
}

export function usePostV4SystemConfigOauthClients<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.oauth.clients.post>[0]
      options?: Parameters<typeof client.v4.system.config.oauth.clients.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigOauthClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.oauth.clients.post>[0]
        options?: Parameters<typeof client.v4.system.config.oauth.clients.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.oauth.clients.post>[0]
            options?: Parameters<typeof client.v4.system.config.oauth.clients.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.oauth.clients.post(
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

export function getGetV4SystemConfigOauthClientsClientIdKey(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
) {
  return ['v4', '/v4/system/config/oauth/clients/{client_id}', params] as const
}

export function useGetV4SystemConfigOauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigOauthClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.oauth
          .clients(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigOauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigOauthClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.oauth
          .clients(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigOauthClientsClientIdKey() {
  return ['v4', '/v4/system/config/oauth/clients/{client_id}', 'PUT'] as const
}

export function usePutV4SystemConfigOauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigOauthClientsClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.oauth
          .clients(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4SystemConfigOauthClientsClientIdKey() {
  return ['v4', '/v4/system/config/oauth/clients/{client_id}', 'DELETE'] as const
}

export function useDeleteV4SystemConfigOauthClientsClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SystemConfigOauthClientsClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v4.system.config.oauth.clients>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.oauth
          .clients(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SystemConfigPoliciesClassificationsKey() {
  return ['v4', '/v4/system/config/policies/classifications'] as const
}

export function useGetV4SystemConfigPoliciesClassifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.classifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesClassificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.system.config.policies.classifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigPoliciesClassifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.classifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesClassificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.system.config.policies.classifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigPoliciesClassificationsKey() {
  return ['v4', '/v4/system/config/policies/classifications', 'PUT'] as const
}

export function usePutV4SystemConfigPoliciesClassifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.policies.classifications.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.classifications.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigPoliciesClassificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.policies.classifications.put>[0]
        options?: Parameters<typeof client.v4.system.config.policies.classifications.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.policies.classifications.put>[0]
            options?: Parameters<typeof client.v4.system.config.policies.classifications.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.policies.classifications.put(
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

export function getGetV4SystemConfigPoliciesGuestUsersKey() {
  return ['v4', '/v4/system/config/policies/guest_users'] as const
}

export function useGetV4SystemConfigPoliciesGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.guest_users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesGuestUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.system.config.policies.guest_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigPoliciesGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.guest_users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesGuestUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.system.config.policies.guest_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigPoliciesGuestUsersKey() {
  return ['v4', '/v4/system/config/policies/guest_users', 'PUT'] as const
}

export function usePutV4SystemConfigPoliciesGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.policies.guest_users.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.guest_users.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigPoliciesGuestUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.policies.guest_users.put>[0]
        options?: Parameters<typeof client.v4.system.config.policies.guest_users.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.policies.guest_users.put>[0]
            options?: Parameters<typeof client.v4.system.config.policies.guest_users.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.policies.guest_users.put(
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

export function getGetV4SystemConfigPoliciesMfaKey() {
  return ['v4', '/v4/system/config/policies/mfa'] as const
}

export function useGetV4SystemConfigPoliciesMfa<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.mfa.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesMfaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.policies.mfa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigPoliciesMfa<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.mfa.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesMfaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.policies.mfa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigPoliciesMfaKey() {
  return ['v4', '/v4/system/config/policies/mfa', 'PUT'] as const
}

export function usePutV4SystemConfigPoliciesMfa<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.policies.mfa.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.mfa.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigPoliciesMfaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.policies.mfa.put>[0]
        options?: Parameters<typeof client.v4.system.config.policies.mfa.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.policies.mfa.put>[0]
            options?: Parameters<typeof client.v4.system.config.policies.mfa.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.policies.mfa.put(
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

export function getGetV4SystemConfigPoliciesPasswordsKey() {
  return ['v4', '/v4/system/config/policies/passwords'] as const
}

export function useGetV4SystemConfigPoliciesPasswords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.passwords.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesPasswordsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.policies.passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigPoliciesPasswords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.policies.passwords.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesPasswordsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.policies.passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigPoliciesPasswordsKey() {
  return ['v4', '/v4/system/config/policies/passwords', 'PUT'] as const
}

export function usePutV4SystemConfigPoliciesPasswords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.policies.passwords.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.passwords.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigPoliciesPasswordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.policies.passwords.put>[0]
        options?: Parameters<typeof client.v4.system.config.policies.passwords.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.policies.passwords.put>[0]
            options?: Parameters<typeof client.v4.system.config.policies.passwords.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.policies.passwords.put(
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

export function getPostV4SystemConfigPoliciesPasswordsEnforceChangeKey() {
  return ['v4', '/v4/system/config/policies/passwords/enforce_change', 'POST'] as const
}

export function usePostV4SystemConfigPoliciesPasswordsEnforceChange<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v4.system.config.policies.passwords.enforce_change.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.enforce_change.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.system.config.policies.passwords.enforce_change.post>[0]
      options?: Parameters<typeof client.v4.system.config.policies.passwords.enforce_change.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigPoliciesPasswordsEnforceChangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.enforce_change.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.system.config.policies.passwords.enforce_change.post>[0]
        options?: Parameters<
          typeof client.v4.system.config.policies.passwords.enforce_change.post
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
              typeof client.v4.system.config.policies.passwords.enforce_change.post
            >[0]
            options?: Parameters<
              typeof client.v4.system.config.policies.passwords.enforce_change.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v4.system.config.policies.passwords.enforce_change.post(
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

export function getGetV4SystemConfigPoliciesPasswordsPasswordTypeKey(
  params: Parameters<typeof client.v4.system.config.policies.passwords>[0],
) {
  return ['v4', '/v4/system/config/policies/passwords/{password_type}', params] as const
}

export function useGetV4SystemConfigPoliciesPasswordsPasswordType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.policies.passwords>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesPasswordsPasswordTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.policies
          .passwords(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigPoliciesPasswordsPasswordType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.policies.passwords>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigPoliciesPasswordsPasswordTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.policies
          .passwords(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4SystemConfigSettingsAuthKey() {
  return ['v4', '/v4/system/config/settings/auth'] as const
}

export function useGetV4SystemConfigSettingsAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.auth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsAuthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigSettingsAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.auth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsAuthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigSettingsAuthKey() {
  return ['v4', '/v4/system/config/settings/auth', 'PUT'] as const
}

export function usePutV4SystemConfigSettingsAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.auth.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.settings.auth.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.auth.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigSettingsAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.auth.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.settings.auth.put>[0]
        options?: Parameters<typeof client.v4.system.config.settings.auth.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.settings.auth.put>[0]
            options?: Parameters<typeof client.v4.system.config.settings.auth.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.settings.auth.put(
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

export function getGetV4SystemConfigSettingsDefaultsKey() {
  return ['v4', '/v4/system/config/settings/defaults'] as const
}

export function useGetV4SystemConfigSettingsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.defaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsDefaultsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigSettingsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.defaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsDefaultsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigSettingsDefaultsKey() {
  return ['v4', '/v4/system/config/settings/defaults', 'PUT'] as const
}

export function usePutV4SystemConfigSettingsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.settings.defaults.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.defaults.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigSettingsDefaultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.settings.defaults.put>[0]
        options?: Parameters<typeof client.v4.system.config.settings.defaults.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.settings.defaults.put>[0]
            options?: Parameters<typeof client.v4.system.config.settings.defaults.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.settings.defaults.put(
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

export function getGetV4SystemConfigSettingsEventlogKey() {
  return ['v4', '/v4/system/config/settings/eventlog'] as const
}

export function useGetV4SystemConfigSettingsEventlog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.eventlog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsEventlogKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.eventlog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigSettingsEventlog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.eventlog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsEventlogKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.eventlog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigSettingsEventlogKey() {
  return ['v4', '/v4/system/config/settings/eventlog', 'PUT'] as const
}

export function usePutV4SystemConfigSettingsEventlog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.settings.eventlog.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.eventlog.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigSettingsEventlogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.settings.eventlog.put>[0]
        options?: Parameters<typeof client.v4.system.config.settings.eventlog.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.settings.eventlog.put>[0]
            options?: Parameters<typeof client.v4.system.config.settings.eventlog.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.settings.eventlog.put(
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

export function getGetV4SystemConfigSettingsGeneralKey() {
  return ['v4', '/v4/system/config/settings/general'] as const
}

export function useGetV4SystemConfigSettingsGeneral<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.general.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsGeneralKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.general.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigSettingsGeneral<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.general.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsGeneralKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.general.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigSettingsGeneralKey() {
  return ['v4', '/v4/system/config/settings/general', 'PUT'] as const
}

export function usePutV4SystemConfigSettingsGeneral<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.general.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.settings.general.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.general.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigSettingsGeneralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.general.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.settings.general.put>[0]
        options?: Parameters<typeof client.v4.system.config.settings.general.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.settings.general.put>[0]
            options?: Parameters<typeof client.v4.system.config.settings.general.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.settings.general.put(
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

export function getGetV4SystemConfigSettingsInfrastructureKey() {
  return ['v4', '/v4/system/config/settings/infrastructure'] as const
}

export function useGetV4SystemConfigSettingsInfrastructure<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.infrastructure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsInfrastructureKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.system.config.settings.infrastructure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigSettingsInfrastructure<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.infrastructure.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsInfrastructureKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.system.config.settings.infrastructure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4SystemConfigSettingsSyslogKey() {
  return ['v4', '/v4/system/config/settings/syslog'] as const
}

export function useGetV4SystemConfigSettingsSyslog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.syslog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsSyslogKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.syslog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigSettingsSyslog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.settings.syslog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigSettingsSyslogKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.settings.syslog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigSettingsSyslogKey() {
  return ['v4', '/v4/system/config/settings/syslog', 'PUT'] as const
}

export function usePutV4SystemConfigSettingsSyslog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.settings.syslog.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.syslog.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigSettingsSyslogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.settings.syslog.put>[0]
        options?: Parameters<typeof client.v4.system.config.settings.syslog.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.settings.syslog.put>[0]
            options?: Parameters<typeof client.v4.system.config.settings.syslog.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.settings.syslog.put(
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

export function getGetV4SystemConfigStorageS3Key() {
  return ['v4', '/v4/system/config/storage/s3'] as const
}

export function useGetV4SystemConfigStorageS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.storage.s3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigStorageS3Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.storage.s3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigStorageS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.storage.s3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigStorageS3Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.storage.s3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SystemConfigStorageS3Key() {
  return ['v4', '/v4/system/config/storage/s3', 'PUT'] as const
}

export function usePutV4SystemConfigStorageS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.storage.s3.put>[0]
      options?: Parameters<typeof client.v4.system.config.storage.s3.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SystemConfigStorageS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.storage.s3.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.storage.s3.put>[0]
        options?: Parameters<typeof client.v4.system.config.storage.s3.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.storage.s3.put>[0]
            options?: Parameters<typeof client.v4.system.config.storage.s3.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.storage.s3.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SystemConfigStorageS3Key() {
  return ['v4', '/v4/system/config/storage/s3', 'POST'] as const
}

export function usePostV4SystemConfigStorageS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.storage.s3.post>[0]
      options?: Parameters<typeof client.v4.system.config.storage.s3.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigStorageS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.storage.s3.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.storage.s3.post>[0]
        options?: Parameters<typeof client.v4.system.config.storage.s3.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.storage.s3.post>[0]
            options?: Parameters<typeof client.v4.system.config.storage.s3.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.storage.s3.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SystemConfigStorageS3TagsKey() {
  return ['v4', '/v4/system/config/storage/s3/tags'] as const
}

export function useGetV4SystemConfigStorageS3Tags<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.storage.s3.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigStorageS3TagsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.storage.s3.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigStorageS3Tags<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.system.config.storage.s3.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigStorageS3TagsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.storage.s3.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SystemConfigStorageS3TagsKey() {
  return ['v4', '/v4/system/config/storage/s3/tags', 'POST'] as const
}

export function usePostV4SystemConfigStorageS3Tags<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[0]
      options?: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SystemConfigStorageS3TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[0]
        options?: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[0]
            options?: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.storage.s3.tags.post(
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

export function getGetV4SystemConfigStorageS3TagsIdKey(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
) {
  return ['v4', '/v4/system/config/storage/s3/tags/{id}', params] as const
}

export function useGetV4SystemConfigStorageS3TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigStorageS3TagsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.storage.s3
          .tags(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SystemConfigStorageS3TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SystemConfigStorageS3TagsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.system.config.storage.s3
          .tags(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4SystemConfigStorageS3TagsIdKey() {
  return ['v4', '/v4/system/config/storage/s3/tags/{id}', 'DELETE'] as const
}

export function useDeleteV4SystemConfigStorageS3TagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4SystemConfigStorageS3TagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']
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
              ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.system.config.storage.s3
          .tags(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4UploadsTokenKey() {
  return ['v4', '/v4/uploads/{token}', 'PUT'] as const
}

export function usePutV4UploadsToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UploadsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.uploads(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4UploadsTokenKey() {
  return ['v4', '/v4/uploads/{token}', 'POST'] as const
}

export function usePostV4UploadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.uploads>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UploadsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.uploads>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.uploads>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.uploads>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.uploads(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UploadsTokenKey() {
  return ['v4', '/v4/uploads/{token}', 'DELETE'] as const
}

export function useDeleteV4UploadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UploadsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.uploads(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserAccountKey(options?: Parameters<typeof client.v4.user.account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/account', keyArgs] as const
}

export function useGetV4UserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UserAccountKey() {
  return ['v4', '/v4/user/account', 'PUT'] as const
}

export function usePutV4UserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.account.put>[0]
      options?: Parameters<typeof client.v4.user.account.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.user.account.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.account.put>[0]
        options?: Parameters<typeof client.v4.user.account.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.account.put>[0]
            options?: Parameters<typeof client.v4.user.account.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserAccountAvatarKey() {
  return ['v4', '/v4/user/account/avatar'] as const
}

export function useGetV4UserAccountAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.avatar.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountAvatarKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.avatar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccountAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.avatar.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountAvatarKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.avatar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4UserAccountAvatarKey() {
  return ['v4', '/v4/user/account/avatar', 'POST'] as const
}

export function usePostV4UserAccountAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.avatar.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.account.avatar.post>[0]
      options?: Parameters<typeof client.v4.user.account.avatar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserAccountAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.avatar.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.account.avatar.post>[0]
        options?: Parameters<typeof client.v4.user.account.avatar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.account.avatar.post>[0]
            options?: Parameters<typeof client.v4.user.account.avatar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.avatar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserAccountAvatarKey() {
  return ['v4', '/v4/user/account/avatar', 'DELETE'] as const
}

export function useDeleteV4UserAccountAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.avatar.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.user.account.avatar.delete>[0]
      options?: Parameters<typeof client.v4.user.account.avatar.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserAccountAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.avatar.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.user.account.avatar.delete>[0]
        options?: Parameters<typeof client.v4.user.account.avatar.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.user.account.avatar.delete>[0]
            options?: Parameters<typeof client.v4.user.account.avatar.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.avatar.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserAccountCustomerKey() {
  return ['v4', '/v4/user/account/customer'] as const
}

export function useGetV4UserAccountCustomer<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.customer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountCustomerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccountCustomer<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.customer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountCustomerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UserAccountCustomerKey() {
  return ['v4', '/v4/user/account/customer', 'PUT'] as const
}

export function usePutV4UserAccountCustomer<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.account.customer.put>[0]
      options?: Parameters<typeof client.v4.user.account.customer.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserAccountCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.customer.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.account.customer.put>[0]
        options?: Parameters<typeof client.v4.user.account.customer.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.account.customer.put>[0]
            options?: Parameters<typeof client.v4.user.account.customer.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.customer.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserAccountCustomerKeypairKey() {
  return ['v4', '/v4/user/account/customer/keypair'] as const
}

export function useGetV4UserAccountCustomerKeypair<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.customer.keypair.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountCustomerKeypairKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.customer.keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccountCustomerKeypair<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.customer.keypair.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountCustomerKeypairKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.customer.keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4UserAccountKeypairKey(
  options?: Parameters<typeof client.v4.user.account.keypair.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/account/keypair', keyArgs] as const
}

export function useGetV4UserAccountKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.keypair.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountKeypairKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccountKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.keypair.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountKeypairKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.keypair.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4UserAccountKeypairKey() {
  return ['v4', '/v4/user/account/keypair', 'POST'] as const
}

export function usePostV4UserAccountKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypair.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.account.keypair.post>[0]
      options?: Parameters<typeof client.v4.user.account.keypair.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserAccountKeypairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.keypair.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.account.keypair.post>[0]
        options?: Parameters<typeof client.v4.user.account.keypair.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.account.keypair.post>[0]
            options?: Parameters<typeof client.v4.user.account.keypair.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.keypair.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserAccountKeypairKey() {
  return ['v4', '/v4/user/account/keypair', 'DELETE'] as const
}

export function useDeleteV4UserAccountKeypair<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.keypair.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypair.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.user.account.keypair.delete>[0]
      options?: Parameters<typeof client.v4.user.account.keypair.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserAccountKeypairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.keypair.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.user.account.keypair.delete>[0]
        options?: Parameters<typeof client.v4.user.account.keypair.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.user.account.keypair.delete>[0]
            options?: Parameters<typeof client.v4.user.account.keypair.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.keypair.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserAccountKeypairsKey() {
  return ['v4', '/v4/user/account/keypairs'] as const
}

export function useGetV4UserAccountKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.keypairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountKeypairsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccountKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.keypairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountKeypairsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.keypairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4UserAccountKeypairsKey() {
  return ['v4', '/v4/user/account/keypairs', 'POST'] as const
}

export function usePostV4UserAccountKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypairs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.account.keypairs.post>[0]
      options?: Parameters<typeof client.v4.user.account.keypairs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserAccountKeypairsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.keypairs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.account.keypairs.post>[0]
        options?: Parameters<typeof client.v4.user.account.keypairs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.account.keypairs.post>[0]
            options?: Parameters<typeof client.v4.user.account.keypairs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.keypairs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserAccountMfaKey() {
  return ['v4', '/v4/user/account/mfa'] as const
}

export function useGetV4UserAccountMfa<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.mfa.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4UserAccountMfaKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.mfa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccountMfa<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.mfa.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4UserAccountMfaKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.mfa.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4UserAccountMfaKey() {
  return ['v4', '/v4/user/account/mfa', 'DELETE'] as const
}

export function useDeleteV4UserAccountMfa<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.mfa.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.user.account.mfa.delete>[0]
      options: Parameters<typeof client.v4.user.account.mfa.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserAccountMfaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.mfa.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.user.account.mfa.delete>[0]
        options: Parameters<typeof client.v4.user.account.mfa.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.user.account.mfa.delete>[0]
            options: Parameters<typeof client.v4.user.account.mfa.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.mfa.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserAccountMfaTotpKey() {
  return ['v4', '/v4/user/account/mfa/totp'] as const
}

export function useGetV4UserAccountMfaTotp<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.mfa.totp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountMfaTotpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.mfa.totp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserAccountMfaTotp<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.account.mfa.totp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserAccountMfaTotpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.account.mfa.totp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4UserAccountMfaTotpKey() {
  return ['v4', '/v4/user/account/mfa/totp', 'POST'] as const
}

export function usePostV4UserAccountMfaTotp<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.account.mfa.totp.post>[0]
      options?: Parameters<typeof client.v4.user.account.mfa.totp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserAccountMfaTotpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.account.mfa.totp.post>[0]
        options?: Parameters<typeof client.v4.user.account.mfa.totp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.account.mfa.totp.post>[0]
            options?: Parameters<typeof client.v4.user.account.mfa.totp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.mfa.totp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserAccountMfaTotpIdKey() {
  return ['v4', '/v4/user/account/mfa/totp/{id}', 'DELETE'] as const
}

export function useDeleteV4UserAccountMfaTotpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.account.mfa.totp>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserAccountMfaTotpIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.mfa
          .totp(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV4UserAccountPasswordKey() {
  return ['v4', '/v4/user/account/password', 'PUT'] as const
}

export function usePutV4UserAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.password.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.password.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.account.password.put>[0]
      options?: Parameters<typeof client.v4.user.account.password.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserAccountPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.account.password.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.account.password.put>[0]
        options?: Parameters<typeof client.v4.user.account.password.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.account.password.put>[0]
            options?: Parameters<typeof client.v4.user.account.password.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.account.password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4UserLogoutKey() {
  return ['v4', '/v4/user/logout', 'POST'] as const
}

export function usePostV4UserLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v4.user.logout.post>[0]
      options?: Parameters<typeof client.v4.user.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.user.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v4.user.logout.post>[0]
        options?: Parameters<typeof client.v4.user.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v4.user.logout.post>[0]
            options?: Parameters<typeof client.v4.user.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserNotificationsConfigKey() {
  return ['v4', '/v4/user/notifications/config'] as const
}

export function useGetV4UserNotificationsConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.notifications.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserNotificationsConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.notifications.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserNotificationsConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.notifications.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserNotificationsConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.notifications.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UserNotificationsConfigIdKey() {
  return ['v4', '/v4/user/notifications/config/{id}', 'PUT'] as const
}

export function usePutV4UserNotificationsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.notifications.config>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.notifications.config>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.notifications.config>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserNotificationsConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.notifications.config>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.notifications
          .config(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserOauthApprovalsKey(
  options?: Parameters<typeof client.v4.user.oauth.approvals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/oauth/approvals', keyArgs] as const
}

export function useGetV4UserOauthApprovals<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.oauth.approvals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserOauthApprovalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.oauth.approvals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserOauthApprovals<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.oauth.approvals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserOauthApprovalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.oauth.approvals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4UserOauthApprovalsClientIdKey() {
  return ['v4', '/v4/user/oauth/approvals/{client_id}', 'DELETE'] as const
}

export function useDeleteV4UserOauthApprovalsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.oauth.approvals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserOauthApprovalsClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.oauth
          .approvals(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserOauthAuthorizationsKey(
  options?: Parameters<typeof client.v4.user.oauth.authorizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/oauth/authorizations', keyArgs] as const
}

export function useGetV4UserOauthAuthorizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.oauth.authorizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserOauthAuthorizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.oauth.authorizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserOauthAuthorizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.oauth.authorizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserOauthAuthorizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.oauth.authorizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4UserOauthAuthorizationsClientIdKey() {
  return ['v4', '/v4/user/oauth/authorizations/{client_id}', 'DELETE'] as const
}

export function useDeleteV4UserOauthAuthorizationsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.oauth.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserOauthAuthorizationsClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v4.user.oauth.authorizations>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.oauth
          .authorizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserOauthAuthorizationsClientIdAuthorizationIdKey() {
  return ['v4', '/v4/user/oauth/authorizations/{client_id}/{authorization_id}', 'DELETE'] as const
}

export function useDeleteV4UserOauthAuthorizationsClientIdAuthorizationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.oauth.authorizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserOauthAuthorizationsClientIdAuthorizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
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
              ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.oauth
          .authorizations(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserPingKey() {
  return ['v4', '/v4/user/ping'] as const
}

export function useGetV4UserPing<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4UserPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserPing<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV4UserPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4UserProfileAttributesKey(
  options?: Parameters<typeof client.v4.user.profileAttributes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/profileAttributes', keyArgs] as const
}

export function useGetV4UserProfileAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.profileAttributes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserProfileAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.profileAttributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserProfileAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.profileAttributes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserProfileAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.profileAttributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UserProfileAttributesKey() {
  return ['v4', '/v4/user/profileAttributes', 'PUT'] as const
}

export function usePutV4UserProfileAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.profileAttributes.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.profileAttributes.put>[0]
      options?: Parameters<typeof client.v4.user.profileAttributes.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserProfileAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.profileAttributes.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.profileAttributes.put>[0]
        options?: Parameters<typeof client.v4.user.profileAttributes.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.profileAttributes.put>[0]
            options?: Parameters<typeof client.v4.user.profileAttributes.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.profileAttributes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4UserProfileAttributesKey() {
  return ['v4', '/v4/user/profileAttributes', 'POST'] as const
}

export function usePostV4UserProfileAttributes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.profileAttributes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.profileAttributes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.profileAttributes.post>[0]
      options?: Parameters<typeof client.v4.user.profileAttributes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserProfileAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.profileAttributes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.profileAttributes.post>[0]
        options?: Parameters<typeof client.v4.user.profileAttributes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.profileAttributes.post>[0]
            options?: Parameters<typeof client.v4.user.profileAttributes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.profileAttributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserProfileAttributesKeyKey() {
  return ['v4', '/v4/user/profileAttributes/{key}', 'DELETE'] as const
}

export function useDeleteV4UserProfileAttributesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.profileAttributes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.profileAttributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.profileAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserProfileAttributesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.profileAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user
          .profileAttributes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserSubscriptionsDownloadSharesKey(
  options?: Parameters<typeof client.v4.user.subscriptions.download_shares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/subscriptions/download_shares', keyArgs] as const
}

export function useGetV4UserSubscriptionsDownloadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.subscriptions.download_shares.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserSubscriptionsDownloadSharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.user.subscriptions.download_shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserSubscriptionsDownloadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.subscriptions.download_shares.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserSubscriptionsDownloadSharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4.user.subscriptions.download_shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UserSubscriptionsDownloadSharesKey() {
  return ['v4', '/v4/user/subscriptions/download_shares', 'PUT'] as const
}

export function usePutV4UserSubscriptionsDownloadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[0]
      options?: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserSubscriptionsDownloadSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[0]
        options?: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[0]
            options?: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions.download_shares.put(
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

export function getPostV4UserSubscriptionsDownloadSharesShareIdKey() {
  return ['v4', '/v4/user/subscriptions/download_shares/{share_id}', 'POST'] as const
}

export function usePostV4UserSubscriptionsDownloadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.subscriptions.download_shares>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserSubscriptionsDownloadSharesShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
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
              ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions
          .download_shares(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserSubscriptionsDownloadSharesShareIdKey() {
  return ['v4', '/v4/user/subscriptions/download_shares/{share_id}', 'DELETE'] as const
}

export function useDeleteV4UserSubscriptionsDownloadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.subscriptions.download_shares>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserSubscriptionsDownloadSharesShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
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
              ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions
          .download_shares(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserSubscriptionsNodesKey(
  options?: Parameters<typeof client.v4.user.subscriptions.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/subscriptions/nodes', keyArgs] as const
}

export function useGetV4UserSubscriptionsNodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.subscriptions.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserSubscriptionsNodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.subscriptions.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserSubscriptionsNodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.subscriptions.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserSubscriptionsNodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.subscriptions.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UserSubscriptionsNodesKey() {
  return ['v4', '/v4/user/subscriptions/nodes', 'PUT'] as const
}

export function usePutV4UserSubscriptionsNodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.subscriptions.nodes.put>[0]
      options?: Parameters<typeof client.v4.user.subscriptions.nodes.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserSubscriptionsNodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.subscriptions.nodes.put>[0]
        options?: Parameters<typeof client.v4.user.subscriptions.nodes.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.subscriptions.nodes.put>[0]
            options?: Parameters<typeof client.v4.user.subscriptions.nodes.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions.nodes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4UserSubscriptionsNodesNodeIdKey() {
  return ['v4', '/v4/user/subscriptions/nodes/{node_id}', 'POST'] as const
}

export function usePostV4UserSubscriptionsNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.subscriptions.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserSubscriptionsNodesNodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions
          .nodes(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserSubscriptionsNodesNodeIdKey() {
  return ['v4', '/v4/user/subscriptions/nodes/{node_id}', 'DELETE'] as const
}

export function useDeleteV4UserSubscriptionsNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.subscriptions.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserSubscriptionsNodesNodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions
          .nodes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UserSubscriptionsUploadSharesKey(
  options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/subscriptions/upload_shares', keyArgs] as const
}

export function useGetV4UserSubscriptionsUploadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserSubscriptionsUploadSharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.subscriptions.upload_shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UserSubscriptionsUploadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UserSubscriptionsUploadSharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.user.subscriptions.upload_shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UserSubscriptionsUploadSharesKey() {
  return ['v4', '/v4/user/subscriptions/upload_shares', 'PUT'] as const
}

export function usePutV4UserSubscriptionsUploadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[0]
      options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UserSubscriptionsUploadSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[0]
        options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[0]
            options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions.upload_shares.put(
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

export function getPostV4UserSubscriptionsUploadSharesShareIdKey() {
  return ['v4', '/v4/user/subscriptions/upload_shares/{share_id}', 'POST'] as const
}

export function usePostV4UserSubscriptionsUploadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.subscriptions.upload_shares>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UserSubscriptionsUploadSharesShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']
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
              ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions
          .upload_shares(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UserSubscriptionsUploadSharesShareIdKey() {
  return ['v4', '/v4/user/subscriptions/upload_shares/{share_id}', 'DELETE'] as const
}

export function useDeleteV4UserSubscriptionsUploadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.user.subscriptions.upload_shares>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UserSubscriptionsUploadSharesShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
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
              ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.user.subscriptions
          .upload_shares(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UsersKey(options?: Parameters<typeof client.v4.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users', keyArgs] as const
}

export function useGetV4Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4UsersKey() {
  return ['v4', '/v4/users', 'POST'] as const
}

export function usePostV4Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.users.post>[0]
      options?: Parameters<typeof client.v4.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.users.post>[0]
        options?: Parameters<typeof client.v4.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.users.post>[0]
            options?: Parameters<typeof client.v4.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UsersUserIdKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}', params, keyArgs] as const
}

export function useGetV4UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UsersUserIdKey() {
  return ['v4', '/v4/users/{user_id}', 'PUT'] as const
}

export function usePutV4UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UsersUserIdKey() {
  return ['v4', '/v4/users/{user_id}', 'DELETE'] as const
}

export function useDeleteV4UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v4.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v4.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UsersUserIdGroupsKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}/groups', params, keyArgs] as const
}

export function useGetV4UsersUserIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UsersUserIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4UsersUserIdLastAdminRoomsKey(
  params: Parameters<typeof client.v4.users>[0],
) {
  return ['v4', '/v4/users/{user_id}/last_admin_rooms', params] as const
}

export function useGetV4UsersUserIdLastAdminRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdLastAdminRoomsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).last_admin_rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UsersUserIdLastAdminRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdLastAdminRoomsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).last_admin_rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4UsersUserIdMfaEmergencyCodeKey() {
  return ['v4', '/v4/users/{user_id}/mfa/emergency_code', 'POST'] as const
}

export function usePostV4UsersUserIdMfaEmergencyCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UsersUserIdMfaEmergencyCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>[1]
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
              ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .users(params)
          .mfa.emergency_code.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4UsersUserIdRolesKey(params: Parameters<typeof client.v4.users>[0]) {
  return ['v4', '/v4/users/{user_id}/roles', params] as const
}

export function useGetV4UsersUserIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UsersUserIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4UsersUserIdRoomsKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['rooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}/rooms', params, keyArgs] as const
}

export function useGetV4UsersUserIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UsersUserIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4UsersUserIdUserAttributesKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}/userAttributes', params, keyArgs] as const
}

export function useGetV4UsersUserIdUserAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdUserAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).userAttributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4UsersUserIdUserAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4UsersUserIdUserAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.users(params).userAttributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4UsersUserIdUserAttributesKey() {
  return ['v4', '/v4/users/{user_id}/userAttributes', 'PUT'] as const
}

export function usePutV4UsersUserIdUserAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4UsersUserIdUserAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .users(params)
          .userAttributes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4UsersUserIdUserAttributesKey() {
  return ['v4', '/v4/users/{user_id}/userAttributes', 'POST'] as const
}

export function usePostV4UsersUserIdUserAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4UsersUserIdUserAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .users(params)
          .userAttributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4UsersUserIdUserAttributesKeyKey() {
  return ['v4', '/v4/users/{user_id}/userAttributes/{key}', 'DELETE'] as const
}

export function useDeleteV4UsersUserIdUserAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.users>['userAttributes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV4UsersUserIdUserAttributesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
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
              ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .users(params)
          .userAttributes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
