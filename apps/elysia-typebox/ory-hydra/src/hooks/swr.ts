import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getAdminKey() {
  return ['admin'] as const
}

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getUserinfoKey() {
  return ['userinfo'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getGetWellKnownJwksJsonKey() {
  return ['.well-known', '/.well-known/jwks.json'] as const
}

export function useGetWellKnownJwksJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWellKnownJwksJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known']['jwks.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWellKnownJwksJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWellKnownJwksJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known']['jwks.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWellKnownOpenidConfigurationKey() {
  return ['.well-known', '/.well-known/openid-configuration'] as const
}

export function useGetWellKnownOpenidConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['openid-configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownOpenidConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['.well-known']['openid-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWellKnownOpenidConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['openid-configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownOpenidConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['.well-known']['openid-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminClientsKey(options?: Parameters<typeof client.admin.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/clients', keyArgs] as const
}

export function useGetAdminClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminClientsKey() {
  return ['admin', '/admin/clients', 'POST'] as const
}

export function usePostAdminClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.clients.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.clients.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.clients.post>[0]
      options?: Parameters<typeof client.admin.clients.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.clients.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.clients.post>[0]
        options?: Parameters<typeof client.admin.clients.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.clients.post>[0]
            options?: Parameters<typeof client.admin.clients.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.clients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminClientsIdKey(params: Parameters<typeof client.admin.clients>[0]) {
  return ['admin', '/admin/clients/{id}', params] as const
}

export function useGetAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminClientsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminClientsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminClientsIdKey() {
  return ['admin', '/admin/clients/{id}', 'PUT'] as const
}

export function usePutAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.clients(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminClientsIdKey() {
  return ['admin', '/admin/clients/{id}', 'DELETE'] as const
}

export function useDeleteAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.clients(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminClientsIdKey() {
  return ['admin', '/admin/clients/{id}', 'PATCH'] as const
}

export function usePatchAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.clients>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.clients>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.clients>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.clients(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminClientsIdLifespansKey() {
  return ['admin', '/admin/clients/{id}/lifespans', 'PUT'] as const
}

export function usePutAdminClientsIdLifespans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['lifespans']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['lifespans']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminClientsIdLifespansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['lifespans']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .clients(params)
          .lifespans.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminClientsIdSecretsRotateKey() {
  return ['admin', '/admin/clients/{id}/secrets/rotate', 'POST'] as const
}

export function usePostAdminClientsIdSecretsRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminClientsIdSecretsRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']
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
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .clients(params)
          .secrets.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminClientsIdSecretsRotateKey() {
  return ['admin', '/admin/clients/{id}/secrets/rotate', 'DELETE'] as const
}

export function useDeleteAdminClientsIdSecretsRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminClientsIdSecretsRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']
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
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .clients(params)
          .secrets.rotate.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminKeysSetKey(params: Parameters<typeof client.admin.keys>[0]) {
  return ['admin', '/admin/keys/{set}', params] as const
}

export function useGetAdminKeysSet<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.admin.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminKeysSetKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminKeysSet<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.admin.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminKeysSetKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminKeysSetKey() {
  return ['admin', '/admin/keys/{set}', 'PUT'] as const
}

export function usePutAdminKeysSet<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admin.keys>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.admin.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.keys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminKeysSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.keys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.keys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.keys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminKeysSetKey() {
  return ['admin', '/admin/keys/{set}', 'POST'] as const
}

export function usePostAdminKeysSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.keys>['post']>[0]
        options?: Parameters<ReturnType<typeof client.admin.keys>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminKeysSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.keys>['post']>[0]
        options?: Parameters<ReturnType<typeof client.admin.keys>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.keys>['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.keys>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.keys(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminKeysSetKey() {
  return ['admin', '/admin/keys/{set}', 'DELETE'] as const
}

export function useDeleteAdminKeysSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminKeysSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminKeysSetKidKey(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
) {
  return ['admin', '/admin/keys/{set}/{kid}', params, params2] as const
}

export function useGetAdminKeysSetKid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminKeysSetKidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.keys(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminKeysSetKid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminKeysSetKidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.keys(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminKeysSetKidKey() {
  return ['admin', '/admin/keys/{set}/{kid}', 'PUT'] as const
}

export function usePutAdminKeysSetKid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminKeysSetKidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.keys(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminKeysSetKidKey() {
  return ['admin', '/admin/keys/{set}/{kid}', 'DELETE'] as const
}

export function useDeleteAdminKeysSetKid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminKeysSetKidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .keys(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminOauth2AuthRequestsConsentKey(
  options: Parameters<typeof client.admin.oauth2.auth.requests.consent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/requests/consent', keyArgs] as const
}

export function useGetAdminOauth2AuthRequestsConsent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.requests.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthRequestsConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.requests.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminOauth2AuthRequestsConsent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.requests.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthRequestsConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.requests.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminOauth2AuthRequestsConsentAcceptKey() {
  return ['admin', '/admin/oauth2/auth/requests/consent/accept', 'PUT'] as const
}

export function usePutAdminOauth2AuthRequestsConsentAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.accept.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.accept.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOauth2AuthRequestsConsentAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.accept.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[0]
        options: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.requests.consent.accept.put(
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

export function getPutAdminOauth2AuthRequestsConsentRejectKey() {
  return ['admin', '/admin/oauth2/auth/requests/consent/reject', 'PUT'] as const
}

export function usePutAdminOauth2AuthRequestsConsentReject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.reject.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.reject.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOauth2AuthRequestsConsentRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.reject.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[0]
        options: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.requests.consent.reject.put(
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

export function getPutAdminOauth2AuthRequestsDeviceAcceptKey() {
  return ['admin', '/admin/oauth2/auth/requests/device/accept', 'PUT'] as const
}

export function usePutAdminOauth2AuthRequestsDeviceAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.device.accept.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.device.accept.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOauth2AuthRequestsDeviceAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.device.accept.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[0]
        options: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.requests.device.accept.put(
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

export function getGetAdminOauth2AuthRequestsLoginKey(
  options: Parameters<typeof client.admin.oauth2.auth.requests.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/requests/login', keyArgs] as const
}

export function useGetAdminOauth2AuthRequestsLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.requests.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthRequestsLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.requests.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminOauth2AuthRequestsLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.requests.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthRequestsLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.requests.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminOauth2AuthRequestsLoginAcceptKey() {
  return ['admin', '/admin/oauth2/auth/requests/login/accept', 'PUT'] as const
}

export function usePutAdminOauth2AuthRequestsLoginAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.accept.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.accept.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOauth2AuthRequestsLoginAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.accept.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[0]
        options: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.requests.login.accept.put(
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

export function getPutAdminOauth2AuthRequestsLoginRejectKey() {
  return ['admin', '/admin/oauth2/auth/requests/login/reject', 'PUT'] as const
}

export function usePutAdminOauth2AuthRequestsLoginReject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.reject.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.reject.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOauth2AuthRequestsLoginRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.reject.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[0]
        options: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.requests.login.reject.put(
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

export function getGetAdminOauth2AuthRequestsLogoutKey(
  options: Parameters<typeof client.admin.oauth2.auth.requests.logout.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/requests/logout', keyArgs] as const
}

export function useGetAdminOauth2AuthRequestsLogout<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.requests.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthRequestsLogoutKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.requests.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminOauth2AuthRequestsLogout<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.requests.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthRequestsLogoutKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.requests.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminOauth2AuthRequestsLogoutAcceptKey() {
  return ['admin', '/admin/oauth2/auth/requests/logout/accept', 'PUT'] as const
}

export function usePutAdminOauth2AuthRequestsLogoutAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.accept.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.accept.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOauth2AuthRequestsLogoutAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.accept.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[0]
        options: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.requests.logout.accept.put(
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

export function getPutAdminOauth2AuthRequestsLogoutRejectKey() {
  return ['admin', '/admin/oauth2/auth/requests/logout/reject', 'PUT'] as const
}

export function usePutAdminOauth2AuthRequestsLogoutReject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.reject.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.reject.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminOauth2AuthRequestsLogoutRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.reject.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[0]
        options: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.requests.logout.reject.put(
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

export function getGetAdminOauth2AuthSessionsConsentKey(
  options: Parameters<typeof client.admin.oauth2.auth.sessions.consent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/sessions/consent', keyArgs] as const
}

export function useGetAdminOauth2AuthSessionsConsent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.sessions.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthSessionsConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.sessions.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminOauth2AuthSessionsConsent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.admin.oauth2.auth.sessions.consent.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOauth2AuthSessionsConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.oauth2.auth.sessions.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminOauth2AuthSessionsConsentKey() {
  return ['admin', '/admin/oauth2/auth/sessions/consent', 'DELETE'] as const
}

export function useDeleteAdminOauth2AuthSessionsConsent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[0]
      options?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminOauth2AuthSessionsConsentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[0]
        options?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[0]
            options?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.sessions.consent.delete(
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

export function getDeleteAdminOauth2AuthSessionsLoginKey() {
  return ['admin', '/admin/oauth2/auth/sessions/login', 'DELETE'] as const
}

export function useDeleteAdminOauth2AuthSessionsLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.login.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.login.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[0]
      options?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminOauth2AuthSessionsLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.login.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[0]
        options?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[0]
            options?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.auth.sessions.login.delete(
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

export function getPostAdminOauth2IntrospectKey() {
  return ['admin', '/admin/oauth2/introspect', 'POST'] as const
}

export function usePostAdminOauth2Introspect<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth2.introspect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.introspect.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.oauth2.introspect.post>[0]
      options?: Parameters<typeof client.admin.oauth2.introspect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminOauth2IntrospectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.introspect.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.oauth2.introspect.post>[0]
        options?: Parameters<typeof client.admin.oauth2.introspect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.oauth2.introspect.post>[0]
            options?: Parameters<typeof client.admin.oauth2.introspect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.introspect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminOauth2TokensKey() {
  return ['admin', '/admin/oauth2/tokens', 'DELETE'] as const
}

export function useDeleteAdminOauth2Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth2.tokens.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.oauth2.tokens.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.oauth2.tokens.delete>[0]
      options: Parameters<typeof client.admin.oauth2.tokens.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminOauth2TokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.oauth2.tokens.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.oauth2.tokens.delete>[0]
        options: Parameters<typeof client.admin.oauth2.tokens.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.oauth2.tokens.delete>[0]
            options: Parameters<typeof client.admin.oauth2.tokens.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.oauth2.tokens.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminTrustGrantsJwtBearerIssuersKey(
  options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers', keyArgs] as const
}

export function useGetAdminTrustGrantsJwtBearerIssuers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTrustGrantsJwtBearerIssuersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.admin.trust.grants['jwt-bearer'].issuers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminTrustGrantsJwtBearerIssuers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTrustGrantsJwtBearerIssuersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.admin.trust.grants['jwt-bearer'].issuers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminTrustGrantsJwtBearerIssuersKey() {
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers', 'POST'] as const
}

export function usePostAdminTrustGrantsJwtBearerIssuers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[0]
      options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTrustGrantsJwtBearerIssuersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[0]
        options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[0]
            options?: Parameters<
              (typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.trust.grants['jwt-bearer'].issuers.post(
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

export function getGetAdminTrustGrantsJwtBearerIssuersIdKey(
  params: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
) {
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers/{id}', params] as const
}

export function useGetAdminTrustGrantsJwtBearerIssuersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTrustGrantsJwtBearerIssuersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.trust.grants['jwt-bearer']
          .issuers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminTrustGrantsJwtBearerIssuersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTrustGrantsJwtBearerIssuersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.trust.grants['jwt-bearer']
          .issuers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminTrustGrantsJwtBearerIssuersIdKey() {
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers/{id}', 'DELETE'] as const
}

export function useDeleteAdminTrustGrantsJwtBearerIssuersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminTrustGrantsJwtBearerIssuersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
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
              ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.trust.grants['jwt-bearer']
          .issuers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCredentialsKey() {
  return ['credentials', '/credentials', 'POST'] as const
}

export function usePostCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credentials.post>[0]
      options?: Parameters<typeof client.credentials.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credentials.post>[0]
        options?: Parameters<typeof client.credentials.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credentials.post>[0]
            options?: Parameters<typeof client.credentials.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthAliveKey() {
  return ['health', '/health/alive'] as const
}

export function useGetHealthAlive<
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.alive.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthAliveKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.alive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthAlive<
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.alive.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthAliveKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.alive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthReadyKey() {
  return ['health', '/health/ready'] as const
}

export function useGetHealthReady<
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthReady<
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauth2AuthKey() {
  return ['oauth2', '/oauth2/auth'] as const
}

export function useGetOauth2Auth<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.auth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.auth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth2AuthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2Auth<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.auth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.auth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth2AuthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth2DeviceAuthKey() {
  return ['oauth2', '/oauth2/device/auth', 'POST'] as const
}

export function usePostOauth2DeviceAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.auth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.auth.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.oauth2.device.auth.post>[0]
      options?: Parameters<typeof client.oauth2.device.auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2DeviceAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.device.auth.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.oauth2.device.auth.post>[0]
        options?: Parameters<typeof client.oauth2.device.auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.oauth2.device.auth.post>[0]
            options?: Parameters<typeof client.oauth2.device.auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.device.auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth2DeviceVerifyKey() {
  return ['oauth2', '/oauth2/device/verify'] as const
}

export function useGetOauth2DeviceVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.device.verify.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth2DeviceVerifyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.device.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2DeviceVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.device.verify.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth2DeviceVerifyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.device.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth2RegisterKey() {
  return ['oauth2', '/oauth2/register', 'POST'] as const
}

export function usePostOauth2Register<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.register.post>[0]
      options?: Parameters<typeof client.oauth2.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2RegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.register.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.register.post>[0]
        options?: Parameters<typeof client.oauth2.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.register.post>[0]
            options?: Parameters<typeof client.oauth2.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth2RegisterIdKey(params: Parameters<typeof client.oauth2.register>[0]) {
  return ['oauth2', '/oauth2/register/{id}', params] as const
}

export function useGetOauth2RegisterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2.register>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth2.register>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2RegisterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.register(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2RegisterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2.register>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth2.register>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2RegisterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.register(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOauth2RegisterIdKey() {
  return ['oauth2', '/oauth2/register/{id}', 'PUT'] as const
}

export function usePutOauth2RegisterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2.register>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth2.register>['put']>[0]
        options?: Parameters<ReturnType<typeof client.oauth2.register>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOauth2RegisterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth2.register>['put']>[0]
        options?: Parameters<ReturnType<typeof client.oauth2.register>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.oauth2.register>['put']>[0]
            options?: Parameters<ReturnType<typeof client.oauth2.register>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.register(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOauth2RegisterIdKey() {
  return ['oauth2', '/oauth2/register/{id}', 'DELETE'] as const
}

export function useDeleteOauth2RegisterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2.register>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOauth2RegisterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.register(params).delete(arg.body, arg.options)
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

export function getGetOauth2SessionsLogoutKey() {
  return ['oauth2', '/oauth2/sessions/logout'] as const
}

export function useGetOauth2SessionsLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.sessions.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2SessionsLogoutKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.sessions.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2SessionsLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth2.sessions.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2SessionsLogoutKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2.sessions.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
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

export function getGetUserinfoKey() {
  return ['userinfo', '/userinfo'] as const
}

export function useGetUserinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.userinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.userinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.userinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.userinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVersionKey() {
  return ['version', '/version'] as const
}

export function useGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
