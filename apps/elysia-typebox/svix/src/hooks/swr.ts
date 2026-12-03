import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1HealthPingKey() {
  return ['api', '/api/v1/health/ping'] as const
}

export function useGetApiV1HealthPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1HealthPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadApiV1HealthPingKey() {
  return ['api', '/api/v1/health/ping'] as const
}

export function useHeadApiV1HealthPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.ping.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.ping.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadApiV1HealthPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.ping.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1HealthPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.ping.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.ping.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadApiV1HealthPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.ping.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.ping.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1HealthKey() {
  return ['api', '/api/v1/health'] as const
}

export function useGetApiV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadApiV1HealthKey() {
  return ['api', '/api/v1/health'] as const
}

export function useHeadApiV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadApiV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadApiV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AuthLogoutKey() {
  return ['api', '/api/v1/auth/logout', 'POST'] as const
}

export function usePostApiV1AuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
      options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AuthLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
        options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
            options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.auth.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AuthAppPortalAccessAppIdKey() {
  return ['api', '/api/v1/auth/app-portal-access/{app_id}', 'POST'] as const
}

export function usePostApiV1AuthAppPortalAccessAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.auth)['app-portal-access']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AuthAppPortalAccessAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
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
              ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.auth['app-portal-access'](params).post(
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

export function getGetApiV1AppKey(options?: Parameters<typeof client.api.v1.app.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app', keyArgs] as const
}

export function useGetApiV1App<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.app.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1App<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.app.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppKey() {
  return ['api', '/api/v1/app', 'POST'] as const
}

export function usePostApiV1App<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.app.post>[0]
      options?: Parameters<typeof client.api.v1.app.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.app.post>[0]
        options?: Parameters<typeof client.api.v1.app.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.app.post>[0]
            options?: Parameters<typeof client.api.v1.app.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdKey(params: Parameters<typeof client.api.v1.app>[0]) {
  return ['api', '/api/v1/app/{app_id}', params] as const
}

export function useGetApiV1AppAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppAppIdKey() {
  return ['api', '/api/v1/app/{app_id}', 'PUT'] as const
}

export function usePutApiV1AppAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdKey() {
  return ['api', '/api/v1/app/{app_id}', 'DELETE'] as const
}

export function useDeleteApiV1AppAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AppAppIdKey() {
  return ['api', '/api/v1/app/{app_id}', 'PATCH'] as const
}

export function usePatchApiV1AppAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AppAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/endpoint', params, keyArgs] as const
}

export function useGetApiV1AppAppIdEndpoint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpoint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpoint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).endpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}', params, params2] as const
}

export function useGetApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppAppIdEndpointEndpointIdKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}', 'PUT'] as const
}

export function usePutApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppAppIdEndpointEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdEndpointEndpointIdKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}', 'DELETE'] as const
}

export function useDeleteApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdEndpointEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AppAppIdEndpointEndpointIdKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}', 'PATCH'] as const
}

export function usePatchApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AppAppIdEndpointEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdSecretKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret', params, params2] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdSecretKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdSecretKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointEndpointIdSecretRotateKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/rotate', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpointEndpointIdSecretRotate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointEndpointIdSecretRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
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
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['secret']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['secret']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .secret.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdStatsKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointEndpointIdSendExampleKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/send-example', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpointEndpointIdSendExample<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointEndpointIdSendExampleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          ['send-example'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointEndpointIdRecoverKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/recover', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpointEndpointIdRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointEndpointIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .recover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdHeadersKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers', params, params2] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdHeaders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdHeadersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdHeaders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdHeadersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppAppIdEndpointEndpointIdHeadersKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers', 'PUT'] as const
}

export function usePutApiV1AppAppIdEndpointEndpointIdHeaders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppAppIdEndpointEndpointIdHeadersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AppAppIdEndpointEndpointIdHeadersKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers', 'PATCH'] as const
}

export function usePatchApiV1AppAppIdEndpointEndpointIdHeaders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AppAppIdEndpointEndpointIdHeadersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EventTypeKey(
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/event-type', keyArgs] as const
}

export function useGetApiV1EventType<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EventType<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EventTypeKey() {
  return ['api', '/api/v1/event-type', 'POST'] as const
}

export function usePostApiV1EventType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EventTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['event-type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EventTypeEventTypeNameKey(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
) {
  return ['api', '/api/v1/event-type/{event_type_name}', params] as const
}

export function useGetApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeEventTypeNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeEventTypeNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EventTypeEventTypeNameKey() {
  return ['api', '/api/v1/event-type/{event_type_name}', 'PUT'] as const
}

export function usePutApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EventTypeEventTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['event-type'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1EventTypeEventTypeNameKey() {
  return ['api', '/api/v1/event-type/{event_type_name}', 'DELETE'] as const
}

export function useDeleteApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EventTypeEventTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['event-type'](params).delete(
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

export function getPatchApiV1EventTypeEventTypeNameKey() {
  return ['api', '/api/v1/event-type/{event_type_name}', 'PATCH'] as const
}

export function usePatchApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1EventTypeEventTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['event-type'](params).patch(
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

export function getGetApiV1AppAppIdMsgKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg', params, keyArgs] as const
}

export function useGetApiV1AppAppIdMsg<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsg<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdMsgKey() {
  return ['api', '/api/v1/app/{app_id}/msg', 'POST'] as const
}

export function usePostApiV1AppAppIdMsg<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdMsgKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).msg.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}', params, params2, keyArgs] as const
}

export function useGetApiV1AppAppIdMsgMsgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdMsgMsgIdContentKey() {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/content', 'DELETE'] as const
}

export function useDeleteApiV1AppAppIdMsgMsgIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdMsgMsgIdContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .content.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AppAppIdMsgBulkExpungeKey() {
  return ['api', '/api/v1/app/{app_id}/msg/bulk-expunge', 'POST'] as const
}

export function usePostApiV1AppAppIdMsgBulkExpunge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdMsgBulkExpungeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg['bulk-expunge'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
) {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1AppAppIdMsgMsgIdAttemptAttemptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgIdAttemptAttemptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentKey() {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/content',
    'DELETE',
  ] as const
}

export function useDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
            >['content']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
            >['content']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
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
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
              >['content']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
              >['content']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt(params3)
          .content.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdEndpointKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/endpoint', params, params2, keyArgs] as const
}

export function useGetApiV1AppAppIdMsgMsgIdEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdEndpointKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgIdEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdEndpointKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendKey() {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/resend', 'POST'] as const
}

export function usePostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['resend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint(params3)
          .resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdMsgKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/msg',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdMsg<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdMsgKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdMsg<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdMsgKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdAttemptEndpointEndpointIdKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AppAppIdAttemptEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptEndpointEndpointIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.endpoint(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdAttemptEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptEndpointEndpointIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.endpoint(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdAttemptMsgMsgIdKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/attempt/msg/{msg_id}', params, params2, keyArgs] as const
}

export function useGetApiV1AppAppIdAttemptMsgMsgId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptMsgMsgIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.msg(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdAttemptMsgMsgId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptMsgMsgIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.msg(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
